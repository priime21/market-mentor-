import { NextResponse } from "next/server";
import { createMockResponse } from "@/lib/data-providers";

export async function GET() {
  // Server-side: return empty; client uses localStorage
  return NextResponse.json(createMockResponse([]));
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({ success: true, data: body });
}

export async function DELETE(request: Request) {
  const { id } = await request.json();
  return NextResponse.json({ success: true, deleted: id });
}
