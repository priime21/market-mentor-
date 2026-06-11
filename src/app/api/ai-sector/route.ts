import { NextResponse } from "next/server";
import { mockAISector } from "@/lib/mock/data";
import { createMockResponse } from "@/lib/data-providers";

export async function GET() {
  return NextResponse.json(createMockResponse(mockAISector));
}
