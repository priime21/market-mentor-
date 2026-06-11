"use client";

import { useState, useEffect, useCallback } from "react";
import { DashboardLayout, PageSection, Card, LoadingState } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { QuizQuestionCard } from "@/components/dashboard/QuizQuestionCard";
import { QuizResultsCard } from "@/components/dashboard/QuizResultsCard";
import { localStore } from "@/lib/storage/local-store";
import { getLocalDateString } from "@/lib/utils";
import type { QuizQuestion, QuizResult } from "@/types";

export default function TrainingPage() {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<{ questionId: string; selectedKey: string; isCorrect: boolean; concept: string; topic: string }[]>([]);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<"daily" | "missed">("daily");

  const loadQuiz = useCallback(async (quizMode: "daily" | "missed" = "daily") => {
    setLoading(true);
    setResult(null);
    setCurrentIndex(0);
    setAnswers([]);

    if (quizMode === "missed") {
      const res = await fetch("/api/quiz/missed");
      const data = await res.json();
      setQuestions(data.questions ?? []);
      setLoading(false);
      return;
    }

    const date = getLocalDateString();
    const cached = localStore.getQuizForDate(date);
    if (cached?.questions?.length) {
      setQuestions(cached.questions as QuizQuestion[]);
      setLoading(false);
      return;
    }

    const equity = localStore.getEquityWatchlist().map((i) => i.ticker).join(",");
    const crypto = localStore.getCryptoWatchlist().map((i) => i.ticker).join(",");
    const theses = localStore.getTheses().map((t) => t.asset).join(",");
    const res = await fetch(`/api/quiz/get-today?equity=${equity}&crypto=${crypto}&theses=${theses}`);
    const data = await res.json();
    if (data.questions) {
      setQuestions(data.questions);
      localStore.setQuizForDate(date, data.questions);
    }
    setLoading(false);
  }, []);

  useEffect(() => { loadQuiz("daily"); }, [loadQuiz]);

  const handleAnswer = (selectedKey: "A" | "B" | "C" | "D", isCorrect: boolean) => {
    const q = questions[currentIndex];
    const record = { questionId: q.id, selectedKey, isCorrect, concept: q.concept, topic: q.topic };
    const newAnswers = [...answers, record];
    setAnswers(newAnswers);

    if (!isCorrect) {
      const missed = localStore.getMissedQuestions() as QuizQuestion[];
      if (!missed.find((m) => m.id === q.id)) {
        localStore.setMissedQuestions([...missed, q]);
      }
    }

    if (currentIndex < questions.length - 1) {
      setTimeout(() => setCurrentIndex(currentIndex + 1), 1500);
    } else {
      submitResults(newAnswers);
    }
  };

  const submitResults = async (finalAnswers: typeof answers) => {
    const res = await fetch("/api/quiz/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers: finalAnswers, questionCount: questions.length }),
    });
    const data = await res.json();
    setResult(data.result);
  };

  return (
    <DashboardLayout>
      <Header title="Training Mode" subtitle="Analyst self-assessment — scenario-based market interpretation" isMock />

      <div className="mb-6 flex gap-3">
        <button onClick={() => { setMode("daily"); loadQuiz("daily"); }} className={`rounded-lg px-4 py-2 text-xs ${mode === "daily" ? "bg-accent/20 text-accent" : "bg-surface-elevated text-muted"}`}>
          Daily Assessment
        </button>
        <button onClick={() => { setMode("missed"); loadQuiz("missed"); }} className={`rounded-lg px-4 py-2 text-xs ${mode === "missed" ? "bg-accent/20 text-accent" : "bg-surface-elevated text-muted"}`}>
          Review Missed
        </button>
      </div>

      {loading ? (
        <LoadingState message="Preparing assessment..." />
      ) : result ? (
        <PageSection>
          <QuizResultsCard result={result} />
          <button onClick={() => loadQuiz(mode)} className="mt-4 rounded-lg bg-surface-elevated px-4 py-2 text-xs text-foreground hover:bg-border">
            {mode === "missed" ? "Retry Missed" : "New Assessment Tomorrow"}
          </button>
        </PageSection>
      ) : questions.length === 0 ? (
        <Card className="text-center py-12">
          <p className="text-sm text-muted">No questions available. Complete a daily assessment first.</p>
        </Card>
      ) : (
        <QuizQuestionCard
          question={questions[currentIndex]}
          questionNumber={currentIndex + 1}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
        />
      )}
    </DashboardLayout>
  );
}
