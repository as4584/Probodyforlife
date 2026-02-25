"use client";

import { useState, useRef, useEffect } from "react";
import { buildRecommendation, IntakeAnswers } from "@/lib/recommendations";

interface ChatWidgetProps {
  lang: string;
  t: {
    trigger: string;
    welcome: string;
    step_label: string;
    building: string;
    questions: Record<string, string>;
    options: Record<string, string[]>;
    result_title: string;
    result_intro: string;
    cta_buy: string;
    cta_save: string;
    lead_title: string;
    lead_name: string;
    lead_phone: string;
    lead_email: string;
    lead_submit: string;
  };
}

type Stage =
  | "idle"
  | "welcome"
  | "goal"
  | "frequency"
  | "experience"
  | "challenge"
  | "supplements"
  | "timeline"
  | "trainer"
  | "budget"
  | "loading"
  | "result"
  | "lead"
  | "done";

const STAGES: Stage[] = [
  "goal",
  "frequency",
  "experience",
  "challenge",
  "supplements",
  "timeline",
  "trainer",
  "budget",
];

const STAGE_INDEX: Record<Stage, number> = Object.fromEntries(
  STAGES.map((s, i) => [s, i])
) as Record<Stage, number>;

interface Message {
  role: "ai" | "user";
  text: string;
}

export default function ChatWidget({ lang, t }: ChatWidgetProps) {
  const [stage, setStage] = useState<Stage>("idle");
  const [intake, setIntake] = useState<IntakeAnswers>({});
  const [messages, setMessages] = useState<Message[]>([]);
  const [recommendation, setRecommendation] = useState<ReturnType<typeof buildRecommendation> | null>(null);
  const [leadData, setLeadData] = useState({ name: "", phone: "", email: "" });
  const [aiRationale, setAiRationale] = useState<string>("");
  const bottomRef = useRef<HTMLDivElement>(null);

  // Listen for external open trigger (from hero CTA button)
  useEffect(() => {
    function handleExternalOpen() {
      if (stage === "idle") open();
    }
    window.addEventListener("pb4l:open-chat", handleExternalOpen);
    return () => window.removeEventListener("pb4l:open-chat", handleExternalOpen);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, stage]);

  function open() {
    setStage("welcome");
    setMessages([{ role: "ai", text: t.welcome }]);
  }

  function close() {
    setStage("idle");
    setMessages([]);
    setIntake({});
    setRecommendation(null);
    setAiRationale("");
  }

  function startIntake() {
    const firstStage: Stage = "goal";
    setStage(firstStage);
    setMessages((prev) => [
      ...prev,
      { role: "ai", text: t.questions.goal },
    ]);
  }

  function handleOption(option: string) {
    const currentIndex = STAGE_INDEX[stage];
    const stageKey = stage as keyof IntakeAnswers;

    const newIntake = { ...intake, [stageKey]: option };
    setIntake(newIntake);
    setMessages((prev) => [...prev, { role: "user", text: option }]);

    const nextIndex = currentIndex + 1;

    if (nextIndex >= STAGES.length) {
      // Done with intake — generate recommendation
      setStage("loading");
      setMessages((prev) => [...prev, { role: "ai", text: t.building }]);
      generateRecommendation(newIntake);
    } else {
      const nextStage = STAGES[nextIndex];
      setStage(nextStage);
      const nextQuestion = t.questions[nextStage] ?? "";
      setMessages((prev) => [...prev, { role: "ai", text: nextQuestion }]);
    }
  }

  async function generateRecommendation(finalIntake: IntakeAnswers) {
    const rec = buildRecommendation(finalIntake);
    setRecommendation(rec);

    // Get AI rationale from GPT
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "user",
              content: `Based on this client profile, give a 2-3 sentence performance rationale for their personalized stack called "${rec.name}". Be confident and authoritative. Use elite performance language. No product names yet — just the protocol rationale.`,
            },
          ],
          intake: finalIntake,
          lang,
        }),
      });
      const data = await res.json();
      setAiRationale(data.content ?? rec.rationale);
    } catch {
      setAiRationale(rec.rationale);
    }

    setStage("result");
  }

  const waMessage = recommendation
    ? `Hi! I just completed the PB4L Supplement Finder. My stack is: ${recommendation.name}. I'd like to learn more and place an order.`
    : "Hi! I'm interested in your supplements.";

  const waUrl = `https://wa.me/15512215644?text=${encodeURIComponent(waMessage)}`;

  const currentStageIndex = STAGE_INDEX[stage] ?? -1;
  const progressSteps = STAGES.length;

  return (
    <>
      {/* Floating trigger */}
      {stage === "idle" && (
        <button
          onClick={open}
          className="fixed bottom-6 right-6 z-50 bg-[#c9a84c] hover:bg-[#e0bf70] text-black font-black text-xs tracking-[0.15em] uppercase px-5 py-3 flex items-center gap-2 shadow-2xl transition-all hover:scale-105"
        >
          <span>✦</span>
          {t.trigger}
        </button>
      )}

      {/* Chat Panel */}
      {stage !== "idle" && (
        <div className="fixed bottom-0 right-0 md:bottom-6 md:right-6 z-50 w-full md:w-[420px] h-full md:h-auto md:max-h-[90vh] flex flex-col bg-[#0d0d0d] border border-white/15 shadow-2xl md:rounded-sm overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-black flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#c9a84c] animate-pulse" />
              <span className="text-white text-xs font-black tracking-[0.15em] uppercase">
                PB4L Supplement Finder
              </span>
            </div>
            <button
              onClick={close}
              className="text-gray-500 hover:text-white transition-colors text-lg leading-none"
            >
              ×
            </button>
          </div>

          {/* Progress bar */}
          {currentStageIndex >= 0 && stage !== "loading" && stage !== "result" && stage !== "lead" && stage !== "done" && (
            <div className="px-5 py-2 flex-shrink-0">
              <div className="flex items-center justify-between mb-1">
                <span className="text-gray-500 text-[10px] tracking-widest uppercase">
                  {t.step_label
                    .replace("{step}", String(currentStageIndex + 1))
                    .replace("{total}", String(progressSteps))}
                </span>
              </div>
              <div className="w-full bg-white/10 h-0.5 rounded-full">
                <div
                  className="bg-[#c9a84c] h-0.5 rounded-full transition-all duration-500"
                  style={{ width: `${((currentStageIndex + 1) / progressSteps) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 min-h-0">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] px-4 py-3 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#c9a84c] text-black font-semibold rounded-sm"
                      : "bg-[#1a1a1a] text-gray-200 border border-white/10 rounded-sm"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Loading state */}
            {stage === "loading" && (
              <div className="flex justify-start">
                <div className="bg-[#1a1a1a] border border-white/10 px-4 py-3 rounded-sm flex gap-1.5 items-center">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Recommendation result */}
            {stage === "result" && recommendation && (
              <div className="space-y-4">
                <div className="bg-[#1a1a1a] border border-[#c9a84c]/30 rounded-sm p-4 space-y-3">
                  <div>
                    <span className="text-[#c9a84c] text-[10px] font-black tracking-[0.2em] uppercase">
                      Your Protocol
                    </span>
                    <h3 className="text-white font-black text-base uppercase tracking-wide mt-1">
                      {t.result_title.replace("{name}", recommendation.name)}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    {aiRationale || t.result_intro}
                  </p>
                  <div className="space-y-2 pt-1">
                    {recommendation.products.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
                      >
                        <span className="text-white text-xs font-semibold uppercase tracking-wide">
                          {p.name}
                        </span>
                        {p.price && (
                          <span className="text-[#c9a84c] text-xs font-bold">
                            {p.price}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {recommendation.trainerSuggested && (
                  <div className="bg-white/5 border border-white/10 rounded-sm p-3 text-xs text-gray-400 leading-relaxed">
                    <span className="text-white font-bold">William Zamot</span> — trainer with 35+ years of experience — can guide you through this protocol personally. Ask about training when you connect.
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center bg-[#c9a84c] hover:bg-[#e0bf70] text-black text-xs font-black tracking-[0.12em] uppercase py-3 transition-all"
                  >
                    {t.cta_buy}
                  </a>
                  <button
                    onClick={() => setStage("lead")}
                    className="block w-full text-center bg-transparent border border-white/30 hover:border-white text-white text-xs font-bold tracking-[0.12em] uppercase py-3 transition-all"
                  >
                    {t.cta_save}
                  </button>
                </div>
              </div>
            )}

            {/* Lead capture */}
            {stage === "lead" && (
              <div className="bg-[#1a1a1a] border border-white/10 rounded-sm p-4 space-y-3">
                <h3 className="text-white font-black text-sm uppercase tracking-wide">
                  {t.lead_title}
                </h3>
                <input
                  className="w-full bg-black border border-white/20 text-white text-sm px-3 py-2.5 focus:outline-none focus:border-[#c9a84c] placeholder-gray-600"
                  placeholder={t.lead_name}
                  value={leadData.name}
                  onChange={(e) => setLeadData((d) => ({ ...d, name: e.target.value }))}
                />
                <input
                  className="w-full bg-black border border-white/20 text-white text-sm px-3 py-2.5 focus:outline-none focus:border-[#c9a84c] placeholder-gray-600"
                  placeholder={t.lead_phone}
                  value={leadData.phone}
                  onChange={(e) => setLeadData((d) => ({ ...d, phone: e.target.value }))}
                />
                <input
                  className="w-full bg-black border border-white/20 text-white text-sm px-3 py-2.5 focus:outline-none focus:border-[#c9a84c] placeholder-gray-600"
                  placeholder={t.lead_email}
                  value={leadData.email}
                  onChange={(e) => setLeadData((d) => ({ ...d, email: e.target.value }))}
                />
                <button
                  onClick={() => {
                    console.log("[LEAD CAPTURED]", { ...leadData, ...intake, lang });
                    setStage("done");
                  }}
                  className="w-full bg-white text-black text-xs font-black tracking-[0.15em] uppercase py-3 hover:bg-[#c9a84c] transition-all"
                >
                  {t.lead_submit}
                </button>
              </div>
            )}

            {/* Done */}
            {stage === "done" && (
              <div className="text-center py-4 space-y-3">
                <div className="text-[#c9a84c] text-2xl">✦</div>
                <p className="text-white font-bold text-sm uppercase tracking-wide">
                  {lang === "es" ? "¡Plan enviado!" : "Plan saved!"}
                </p>
                <p className="text-gray-500 text-xs">
                  {lang === "es"
                    ? "Nos pondremos en contacto contigo pronto."
                    : "We'll be in touch shortly."}
                </p>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#c9a84c] text-black text-xs font-black tracking-wider uppercase px-6 py-3 hover:bg-[#e0bf70] transition-all"
                >
                  {t.cta_buy}
                </a>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Option buttons */}
          {STAGES.includes(stage as Stage) && stage !== "loading" && (
            <div className="px-5 py-4 border-t border-white/10 flex flex-col gap-2 flex-shrink-0">
              {(t.options[stage] ?? []).map((option) => (
                <button
                  key={option}
                  onClick={() => handleOption(option)}
                  className="w-full text-left text-white text-xs font-semibold tracking-wide border border-white/20 hover:border-[#c9a84c] hover:text-[#c9a84c] px-4 py-3 transition-all bg-transparent"
                >
                  {option}
                </button>
              ))}
            </div>
          )}

          {/* Welcome CTA */}
          {stage === "welcome" && (
            <div className="px-5 py-4 border-t border-white/10 flex-shrink-0">
              <button
                onClick={startIntake}
                className="w-full bg-[#c9a84c] hover:bg-[#e0bf70] text-black text-xs font-black tracking-[0.15em] uppercase py-3 transition-all"
              >
                {lang === "es" ? "COMENZAR →" : "START →"}
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
