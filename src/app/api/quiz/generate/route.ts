import { NextResponse } from "next/server";
import { generateDailyQuiz } from "@/lib/quiz/engine";

export async function POST() {
  // Future: OpenAI-powered quiz generation from market briefings
  const questions = generateDailyQuiz(8);
  return NextResponse.json({
    questions,
    source: "Demo Generator — connect OPENAI_API_KEY for AI-generated quizzes",
    isMock: true,
  });
}
