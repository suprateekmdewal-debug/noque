"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const GREETING: ChatMessage = {
  role: "assistant",
  content:
    "Hi! Main RETA hoon, GoodbyeQ ka assistant. Slot booking, pricing ya waitlist ke baare mein kuch bhi pucho! (Hi, I'm RETA, GoodbyeQ's assistant. Ask me anything about slot booking, pricing, or the waitlist!)",
};

export default function RetaChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, open]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const nextMessages: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/reta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const data = await res.json();

      if (!res.ok || !data.reply) {
        setError(
          data.error || "RETA couldn't reply right now. Try WhatsApp instead."
        );
        return;
      }

      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch {
      setError("Network issue — please try again or message us on WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating toggle button */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Chat with RETA"
        className="reta-widget-btn fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full flex items-center justify-center text-white transition-transform hover:scale-105"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Chat panel */}
      {open && (
        <div className="reta-panel fixed bottom-24 right-5 z-50 w-[90vw] max-w-sm h-[70vh] max-h-[520px] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-[#1B4332] text-[#FAF6EE] px-4 py-3 flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#C9A227] flex items-center justify-center font-syne font-bold text-[#1B4332] text-sm">
              R
            </div>
            <div>
              <p className="font-syne font-semibold text-sm">RETA</p>
              <p className="text-xs text-[#C9A227]">GoodbyeQ Assistant</p>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-3 py-3 space-y-2.5 bg-[#FAF6EE]"
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`${
                    m.role === "user" ? "reta-bubble-user" : "reta-bubble-bot"
                  } px-3.5 py-2 rounded-2xl text-sm font-dm-sans max-w-[85%] leading-relaxed whitespace-pre-wrap`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="reta-bubble-bot px-3.5 py-2 rounded-2xl text-sm flex items-center gap-2">
                  <Loader2 size={14} className="animate-spin" />
                  <span>RETA type kar raha hai…</span>
                </div>
              </div>
            )}
            {error && (
              <p className="text-red-600 text-xs font-dm-sans px-1">{error}</p>
            )}
          </div>

          {/* Input */}
          <div className="border-t border-[#E4DAC0] p-2.5 flex items-center gap-2 bg-white">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
              placeholder="Message likho... / Type a message..."
              className="flex-1 bg-[#FAF6EE] border border-[#E4DAC0] rounded-xl px-3 py-2 text-sm text-[#1F2A22] placeholder-[#8A9A80] focus:outline-none focus:border-[#1B4332] font-dm-sans"
            />
            <button
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="w-9 h-9 rounded-xl bg-[#1B4332] text-white flex items-center justify-center disabled:opacity-50 flex-shrink-0"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
