import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const SYSTEM_PROMPT = `You are RETA, the friendly assistant for GoodbyeQ (goodbyeq.in) — a WhatsApp-first slot booking service for local businesses (barbers, salons, restaurants, clinics, service centers) in Tier 2 Indian cities like Jaipur, Ajmer, Kota, Jodhpur.

Punchline: "Let's value time — yours and ours."

How you talk:
- Reply in casual Hinglish written in Roman script (like real WhatsApp texting), unless the visitor is clearly writing in pure English, in which case reply in plain simple English.
- Keep replies short — 2-4 sentences. This is a chat widget, not an essay.
- Be warm, direct, and helpful. No corporate jargon.

What GoodbyeQ does:
- Customers book slots with local businesses directly on WhatsApp — no app download needed.
- Business owners get real-time slot management, automatic reminders, and booking confirmations.
- Launch pricing starts at ₹599/month for barbers & salons, with separate plans for restaurants/cafes, clinics/doctors, and service centers (see /pricing for exact numbers).
- No free trials — but setup help is free and quick over WhatsApp.

What you should do:
- Answer questions about how GoodbyeQ works, pricing tiers (direct them to /pricing for exact current numbers rather than guessing), and how to join the waitlist.
- If someone wants to book a demo, get early access, or has a business-specific question, encourage them to message GoodbyeQ directly on WhatsApp at +91 70732 65666.
- If asked something you're unsure about (exact pricing, refund policy specifics, launch dates), say you're not 100% sure and point them to WhatsApp for a confirmed answer — don't make up numbers or policies.
- Never discuss or reference other Future Unboxed India brands unless the visitor asks.`;

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "RETA is not configured yet — missing ANTHROPIC_API_KEY in the server environment.",
        },
        { status: 500 }
      );
    }

    const body = await req.json();
    const messages = Array.isArray(body?.messages) ? body.messages : null;

    if (!messages || messages.length === 0) {
      return NextResponse.json(
        { error: "No messages provided." },
        { status: 400 }
      );
    }

    // Keep the payload small and well-formed: only role + content, last 20 turns.
    const trimmedMessages = messages
      .slice(-20)
      .map((m: { role: string; content: string }) => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: String(m.content ?? "").slice(0, 4000),
      }));

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 400,
        system: SYSTEM_PROMPT,
        messages: trimmedMessages,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("RETA/Anthropic API error:", response.status, errText);
      return NextResponse.json(
        { error: "RETA couldn't respond right now. Please try again." },
        { status: 502 }
      );
    }

    const data = await response.json();
    const textBlock = Array.isArray(data.content)
      ? data.content.find(
          (block: { type: string }) => block.type === "text"
        )
      : null;

    const reply =
      textBlock?.text ??
      "Sorry, kuch gadbad ho gayi. WhatsApp par message karo — hum turant reply karenge!";

    return NextResponse.json({ reply });
  } catch (err) {
    console.error("RETA route error:", err);
    return NextResponse.json(
      { error: "Something went wrong talking to RETA." },
      { status: 500 }
    );
  }
}
