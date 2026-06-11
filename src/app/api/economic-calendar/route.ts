import { NextResponse } from "next/server";
import { mockCalendar } from "@/lib/mock/data";
import { createMockResponse } from "@/lib/data-providers";

export async function GET() {
  return NextResponse.json(createMockResponse(mockCalendar));
}
