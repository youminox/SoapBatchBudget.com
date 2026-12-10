"use client";

import { useEffect, useRef, useState } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  suggestedOptions?: string[];
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi! I am the SoapBatchBudget.com AI Advisor. Ask me how to calculate true cost per sellable bar, allocate workshop overhead across batches, compare retail vs. wholesale pricing, or pick soap molds, wire cutters, scales, and packaging.",
      suggestedOptions: [
        "Calculate unit cost for an 18-bar cold process loaf",
        "Should I price my $2.10 bar at 2x wholesale or 2.5x?",
        "Best multi-bar wire soap cutter and 0.01g fragrance scale",
      ],
    },
  ]);

  const visitorIdRef = useRef<string>("sbb-visitor");
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("sbb_visitor_id");
      if (stored) {
        visitorIdRef.current = stored;
      } else {
        const id = "sbb-" + Math.random().toString(36).slice(2, 10);
        localStorage.setItem("sbb_visitor_id", id);
        visitorIdRef.current = id;
      }
    } catch {
      // ignore
    }

    const onOpen = (e: Event) => {
      const custom = e as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom.detail?.prompt) {
        setInput(custom.detail.prompt);
      }
    };

    window.addEventListener(OPEN_CHAT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  async function sendMessage(text?: string) {
    const msg = (text ?? input).trim();
    if (!msg || loading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: msg }]);
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorIdRef.current,
          session_id: sessionId,
          page_url: typeof window !== "undefined" ? window.location.href : "https://soapbatchbudget.com",
          message: msg,
        }),
      });
      const data = await res.json();
      if (data?.session_id) setSessionId(data.session_id);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data?.reply ||
            "I could not reach the advisor right now. Try entering your batch costs in the SoapBatchBudget.com calculator above!",
          suggestedOptions: Array.isArray(data?.suggested_options)
            ? data.suggested_options
            : undefined,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Connection hiccup—please try again in a moment or use the interactive Soap Batch Cost Calculator on the page.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="w-[350px] sm:w-[390px] max-h-[540px] rounded-3xl border border-[#d6cdbd] bg-white shadow-2xl flex flex-col overflow-hidden">
          <div className="bg-[#16231d] text-[#faf8f3] px-4 py-3.5 flex items-center justify-between">
            <div>
              <p className="text-sm font-display font-semibold">SoapBatchBudget Advisor</p>
              <p className="text-[11px] text-[#9ec7b0]">Batch COGS &amp; Wholesale Margin AI (Mini)</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="w-8 h-8 rounded-full bg-[#24382f] hover:bg-[#314c3f] text-sm font-bold flex items-center justify-center cursor-pointer"
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          <div ref={listRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#faf8f3]">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-[#2d5a43] text-white"
                      : "bg-white border border-[#e4ddd0] text-[#16231d]"
                  }`}
                >
                  {m.content}
                </div>
                {m.role === "assistant" && m.suggestedOptions && idx === messages.length - 1 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {m.suggestedOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => sendMessage(opt)}
                        className="text-[11px] rounded-full border border-[#c9d9cf] bg-[#f1f7f3] hover:bg-[#e2efe7] text-[#1e4230] px-2.5 py-1 transition cursor-pointer text-left"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="text-xs text-[#4b5a53] italic">Calculating batch numbers...</div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-3 border-t border-[#e4ddd0] bg-white flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about bar costs, molds, margins..."
              className="flex-1 rounded-xl border border-[#d6cdbd] bg-[#faf8f3] px-3 py-2 text-xs sm:text-sm text-[#16231d] focus:outline-none focus:ring-2 focus:ring-[#2d5a43]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#b85d3b] hover:bg-[#9a492b] disabled:opacity-50 text-white text-xs font-semibold px-4 py-2 transition cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2.5 rounded-full bg-[#16231d] hover:bg-[#2d5a43] text-[#faf8f3] px-5 py-3.5 text-sm font-semibold shadow-xl border border-[#324a3e] transition cursor-pointer"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#6ee7b7] animate-pulse" />
          <span>Soap Pricing AI Chat</span>
        </button>
      )}
    </div>
  );
}
