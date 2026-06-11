import { NextResponse } from "next/server";
import { mockGlobalDashboard } from "@/lib/mock/data";
import { createMockResponse } from "@/lib/data-providers";

export async function GET() {
  const response = createMockResponse(mockGlobalDashboard);
  return NextResponse.json(response);
}
