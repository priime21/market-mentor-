import { NextResponse } from "next/server";
import { mockAlerts } from "@/lib/mock/data";
import { createMockResponse } from "@/lib/data-providers";

export async function GET() {
  return NextResponse.json(createMockResponse(mockAlerts));
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({ success: true, data: body });
}
