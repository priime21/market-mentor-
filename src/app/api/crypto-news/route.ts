import { NextResponse } from "next/server";
import { mockNews } from "@/lib/mock/data";
import { createMockResponse } from "@/lib/data-providers";

export async function GET() {
  const cryptoNews = mockNews.filter((n) =>
    ["Bitcoin", "Ethereum", "Solana", "Altcoins", "DeFi", "Regulation", "Stablecoins"].includes(n.category)
  );
  return NextResponse.json(createMockResponse(cryptoNews));
}
