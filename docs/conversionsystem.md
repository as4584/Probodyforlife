AI CONVERSION SYSTEM — AGENT BUILD SPEC
1. System Objective

Build a QR-activated bilingual AI conversion website that:

Detects user language automatically

Guides users through an AI intake process

Recommends products based on goals

Converts users into buyers or WhatsApp leads

The AI chatbot acts as a digital performance consultant, not customer support.

2. High-Level Architecture
QR Scan
   ↓
Vercel Hosted Website
   ↓
Language Detection Middleware
   ↓
Landing Page
   ↓
AI Intake Chatbot
   ↓
Needs Analysis
   ↓
Product Recommendation
   ↓
Conversion Action
3. Technology Requirements
Framework

Next.js (App Router)

Ubuntu-compatible dev workflow

Vercel deployment

Required Modules
/app
  /[lang]
     page.tsx
     intake/
     results/
  /api
     chatbot/
     intake/
middleware.ts
/locales
   en.json
   es.json
4. Language Detection System

Agent must implement middleware.

Detection Priority

Accept-Language

Browser locale

Manual switcher

Middleware Logic
import { NextResponse } from "next/server";

export function middleware(req) {
  const lang =
    req.headers
      .get("accept-language")
      ?.startsWith("es")
      ? "es"
      : "en";

  return NextResponse.redirect(
    new URL(`/${lang}`, req.url)
  );
}
5. AI Chatbot Purpose

The chatbot replaces:

❌ browsing
❌ guessing products
❌ DM conversations

with:

✅ guided intake
✅ expert consultation
✅ structured recommendation

6. AI Behavior Rules

Agent must configure chatbot to:

Ask ONE question at a time

Store answers

Progress through intake stages

Generate recommendation only after completion

The AI must behave like:

Certified fitness consultant with 30+ years retail experience.

7. Intake System (CORE FEATURE)

The chatbot follows a controlled intake form.

Intake State Machine
START
 ↓
Goal Identification
 ↓
Body Profile
 ↓
Training Level
 ↓
Health Constraints
 ↓
Budget Sensitivity
 ↓
Recommendation Engine
 ↓
Conversion CTA
8. Intake Questions

Agent must implement structured schema.

Step 1 — Goal
What is your primary goal?

Options:

Lose fat

Gain muscle

Improve performance

Recovery

General health

Step 2 — Experience Level
How often do you train?

Beginner

Intermediate

Advanced

Athlete

Step 3 — Timeline
When do you want results?

30 days

60 days

90+ days

Step 4 — Constraints
Do you have dietary restrictions?

None

Lactose sensitive

Vegan

Other

Step 5 — Budget Comfort
Which option fits you best?

Basic essentials

Best value stack

Premium performance

9. Intake Data Model

Agent creates:

type Intake = {
 goal: string;
 experience: string;
 timeline: string;
 restrictions: string;
 budget: string;
};

Store in session or local storage.

10. Recommendation Engine Logic

Agent builds rule-based mapping first.

Example:

if(goal === "Lose fat" && budget === "Premium"){
 return FAT_LOSS_PREMIUM_STACK;
}

Later replaceable with AI reasoning.

11. Recommendation Output Page

Must show:

✅ Personalized Result

Example:

Based on your training level and goals, this stack supports fat metabolism and recovery optimization.

Show

Recommended products

Why selected

Expected outcome

Trust signals

12. Conversion Actions

Agent must include:

Primary CTA:

Buy Now

WhatsApp Order

Secondary:

Talk to Expert

Visit Store

13. AI Prompt Structure (SYSTEM PROMPT)

Agent configures chatbot:

You are a performance nutrition consultant.
Guide users through intake questions.
Never recommend products before intake completion.
Be concise, confident, and professional.
Recommend solutions, not products alone.