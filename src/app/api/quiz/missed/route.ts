import { NextResponse } from "next/server";
import { mockQuizQuestions } from "@/lib/mock/data";

export async function GET() {
  // Returns pool for missed question review (client manages localStorage)
  return NextResponse.json({
    questions: mockQuizQuestions.slice(0, 3),
    source: "Demo — client localStorage tracks missed questions",
    isMock: true,
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({ success: true, saved: body });
}
