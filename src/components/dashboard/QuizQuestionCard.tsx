"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/types";
import { Card } from "../layout/DashboardLayout";
import { cn } from "@/lib/utils";

interface QuizQuestionCardProps {
  question: QuizQuestion;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (selectedKey: "A" | "B" | "C" | "D", isCorrect: boolean) => void;
}

export function QuizQuestionCard({ question, questionNumber, totalQuestions, onAnswer }: QuizQuestionCardProps) {
  const [selected, setSelected] = useState<"A" | "B" | "C" | "D" | null>(null);
  const [revealed, setRevealed] = useState(false);

  const handleSelect = (key: "A" | "B" | "C" | "D") => {
    if (revealed) return;
    setSelected(key);
    setRevealed(true);
    onAnswer(key, key === question.correctKey);
  };

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <span className="text-[10px] uppercase tracking-wider text-muted">
          Question {questionNumber} of {totalQuestions}
        </span>
        <span className="text-[10px] text-muted">{question.difficulty} · {question.topic}</span>
      </div>
      <p className="text-sm font-medium text-foreground leading-relaxed">{question.question}</p>
      <div className="mt-4 space-y-2">
        {question.choices.map((choice) => {
          const isSelected = selected === choice.key;
          const isCorrect = choice.key === question.correctKey;
          let borderClass = "border-border hover:border-accent/50";
          if (revealed && isCorrect) borderClass = "border-positive bg-positive/10";
          else if (revealed && isSelected && !isCorrect) borderClass = "border-negative bg-negative/10";

          return (
            <button
              key={choice.key}
              onClick={() => handleSelect(choice.key)}
              disabled={revealed}
              className={cn(
                "flex w-full items-start gap-3 rounded-lg border p-3 text-left text-xs transition-colors",
                borderClass,
                revealed && "cursor-default"
              )}
            >
              <span className="font-bold text-muted">{choice.key}.</span>
              <span className="text-foreground">{choice.text}</span>
            </button>
          );
        })}
      </div>
      {revealed && (
        <div className="mt-4 space-y-3 border-t border-border pt-4 text-xs">
          <p className={cn("font-medium", selected === question.correctKey ? "text-positive" : "text-negative")}>
            {selected === question.correctKey ? "Correct" : "Incorrect"} — Answer: {question.correctKey}
          </p>
          <p className="text-foreground">{question.explanation}</p>
          <div className="space-y-1 text-muted">
            {Object.entries(question.whyOthersWrong).map(([key, reason]) => (
              <p key={key}><span className="text-foreground">{key}:</span> {reason}</p>
            ))}
          </div>
          <p className="text-accent">Concept: {question.concept}</p>
        </div>
      )}
    </Card>
  );
}
