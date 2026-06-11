import { NextResponse } from "next/server";
import { getMockCoinDeepDive } from "@/lib/mock/data";
import { createMockResponse } from "@/lib/data-providers";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get("symbol") ?? "BTC";
  return NextResponse.json(createMockResponse(getMockCoinDeepDive(symbol)));
}
