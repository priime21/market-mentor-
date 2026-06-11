import { NextResponse } from "next/server";
import { mockThesesDefaults } from "@/lib/mock/data";
import { createMockResponse } from "@/lib/data-providers";

export async function GET() {
  return NextResponse.json(createMockResponse(mockThesesDefaults));
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({ success: true, data: body });
}
