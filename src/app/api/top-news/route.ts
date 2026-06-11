import { NextResponse } from "next/server";
import { mockNews } from "@/lib/mock/news";
import { createMockResponse } from "@/lib/data-providers";

export async function GET() {
  const sorted = [...mockNews].sort((a, b) => b.importanceScore - a.importanceScore);
  return NextResponse.json(createMockResponse(sorted));
}
