import { NextResponse } from "next/server";
import { mockConcepts } from "@/lib/mock/concepts";
import { createMockResponse } from "@/lib/data-providers";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  if (slug) {
    const concept = mockConcepts.find((c) => c.slug === slug);
    return NextResponse.json(createMockResponse(concept ?? null));
  }
  return NextResponse.json(createMockResponse(mockConcepts));
}
