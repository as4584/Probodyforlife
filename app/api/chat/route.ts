import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { buildSystemPrompt, buildIntakeContext } from "@/lib/prompts";
import { IntakeAnswers } from "@/lib/recommendations";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      messages,
      intake,
      lang = "en",
    }: {
      messages: OpenAI.Chat.ChatCompletionMessageParam[];
      intake: IntakeAnswers;
      lang: string;
    } = body;

    const systemPrompt =
      buildSystemPrompt(lang as "en" | "es") + buildIntakeContext(intake);

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "system", content: systemPrompt }, ...messages],
      temperature: 0.7,
      max_tokens: 400,
    });

    const content =
      completion.choices[0]?.message?.content ?? "I'm here to help. What's your main fitness goal?";

    // Log analytics event (could extend to DB/analytics later)
    console.log("[ANALYTICS]", {
      lang,
      intakeStage: Object.keys(intake).length,
      goal: intake.goal,
      budget: intake.budget,
      ts: new Date().toISOString(),
    });

    return NextResponse.json({ content });
  } catch (error) {
    console.error("[/api/chat error]", error);
    return NextResponse.json(
      { content: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
