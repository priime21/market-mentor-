import { NextResponse } from "next/server";
import { generateDailyQuiz, getQuizDate } from "@/lib/quiz/engine";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const equityTickers = searchParams.get("equity")?.split(",").filter(Boolean) ?? [];
  const cryptoTickers = searchParams.get("crypto")?.split(",").filter(Boolean) ?? [];
  const thesisAssets = searchParams.get("theses")?.split(",").filter(Boolean) ?? [];

  const quizDate = getQuizDate();
  const questions = generateDailyQuiz(8, {
    equityTickers,
    cryptoTickers,
    thesisAssets,
  });

  return NextResponse.json({
    quizDate,
    quizType: "daily",
    questions,
    source: "Contextual Quiz Engine (briefing + watchlist/thesis snapshot)",
    timestamp: new Date().toISOString(),
    isMock: true,
  });
}
