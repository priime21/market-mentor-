import { NextResponse } from "next/server";
import { computeQuizResult } from "@/lib/quiz/engine";
import type { QuizAnswerRecord } from "@/lib/quiz/engine";

export async function POST(request: Request) {
  const body = await request.json();
  const answers: QuizAnswerRecord[] = body.answers ?? [];
  const questionCount: number = body.questionCount ?? answers.length;

  const result = computeQuizResult(
    answers.map((a) => ({
      id: a.questionId,
      question: "",
      choices: [],
      correctKey: "A",
      explanation: "",
      whyOthersWrong: {},
      concept: a.concept,
      difficulty: "Advanced",
      topic: a.topic,
    })),
    answers
  );

  return NextResponse.json({
    result: { ...result, total: questionCount },
    saved: true,
    isMock: true,
  });
}
