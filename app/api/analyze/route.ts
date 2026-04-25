import { NextResponse } from "next/server";
import { buildMockAnalysis } from "@/lib/mockAnalysis";
import { AnalysisInput } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as AnalysisInput;

    if (!Array.isArray(payload.nutrients) || !Array.isArray(payload.ingredients)) {
      return NextResponse.json({ error: "Invalid payload format." }, { status: 400 });
    }

    const analysis = buildMockAnalysis(payload);
    return NextResponse.json(analysis);
  } catch {
    return NextResponse.json({ error: "Could not parse request body." }, { status: 400 });
  }
}
