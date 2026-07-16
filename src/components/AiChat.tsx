"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles, X, Send, MessageCircle, Loader2 } from "lucide-react";
import { site } from "@/lib/site-config";
import { cn, waLink } from "@/lib/utils";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const INTENT_KEYWORDS = [
  "quote",
  "price",
  "cost",
  "hire",
  "book",
  "kubook",
  "when can",
  "how soon",
  "available",
  "start",
  "engage",
  "acres",
  "hectares",
  "plot",
  "parcel",
  "subdivision",
  "boundary",
];

function detectHighIntent(messages: Message[]): boolean {
  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  if (!lastUser) return false;
  const text = lastUser.content.toLowerCase();
  return INTENT_KEYWORDS.some((k) => text.includes(k));
}

export default function AiChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: `Hi! I'm Victor's AI assistant. Ask me about land surveys, GIS mapping, timelines, or anything else about his services. How can I help?`,
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, open]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 200);
  }, [open]);

  async function send() {
    const trimmed = input.trim();
    if (!trimmed || busy) return;
    setInput("");
    const next: Message[] = [...messages, { role: "user", content: trimmed }];
    setMessages(next);
    setBusy(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });

      if (!res.ok || !res.body) {
        const err = await res.json().catch(() => ({}));
        setMessages([
          ...next,
          {
            role: "assistant",
            content:
              err.error ??
              "Sorry — I couldn't answer just now. Please try WhatsApp instead.",
          },
        ]);
        setBusy(false);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      setMessages([...next, { role: "assistant", content: "" }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages((prev) => {
          const copy = [...prev];
          copy[copy.length - 1] = { role: "assistant", content: acc };
          return copy;
        });
      }
    } catch {
      setMessages([
        ...next,
        {
          role: "assistant",
          content: "Network hiccup — please try again or use WhatsApp.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  const highIntent = detectHighIntent(messages) && messages.length > 2;
  const conversationSummary = messages
    .filter((m) => m.role === "user")
    .slice(-3)
    .map((m) => m.content)
    .join(" | ");
  const waHandoff = waLink(
    site.whatsapp,
    `Hi Victor, I was chatting with your AI assistant about: ${conversationSummary}. Can we continue here?`,
  );

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Ask Victor's AI"
          className="group fixed bottom-5 left-5 z-30 flex items-center gap-2 rounded-full bg-brand-blue px-4 py-3 text-white shadow-xl shadow-brand-blue/30 transition hover:scale-105 sm:bottom-6 sm:left-6"
        >
          <Sparkles className="h-5 w-5" />
          <span className="hidden text-sm font-medium sm:inline">
            Ask Victor&apos;s AI
          </span>
        </button>
      )}

      {open && (
        <div className="fixed inset-x-2 bottom-2 top-2 z-40 flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:inset-auto sm:bottom-6 sm:left-6 sm:top-auto sm:h-[640px] sm:w-[400px]">
          <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-brand-green to-brand-blue px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <p className="font-display text-sm font-semibold">
                  Victor&apos;s AI Assistant
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] opacity-70">
                  Online · Instant answers
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="rounded-lg p-1 hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            ref={scrollRef}
            className="thin-scroll flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4"
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={cn(
                  "flex",
                  m.role === "user" ? "justify-end" : "justify-start",
                )}
              >
                <div
                  className={cn(
                    "max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                    m.role === "user"
                      ? "bg-brand-green text-white"
                      : "border border-slate-200 bg-white text-slate-800",
                  )}
                >
                  {m.content || (busy ? (
                    <Loader2 className="h-4 w-4 animate-spin text-slate-400" />
                  ) : null)}
                </div>
              </div>
            ))}

            {highIntent && !busy && (
              <a
                href={waHandoff}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-3 text-sm font-medium text-[#128C3F] transition hover:bg-[#25D366]/20"
              >
                <MessageCircle className="h-4 w-4" />
                Continue on WhatsApp with a summary
              </a>
            )}
          </div>

          <div className="border-t border-slate-100 bg-white p-3">
            <div className="flex items-end gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2 focus-within:border-brand-green focus-within:bg-white">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder={
                  busy ? "Thinking…" : "Ask about services, timelines, coverage…"
                }
                disabled={busy}
                rows={1}
                className="flex-1 resize-none bg-transparent px-2 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                onClick={send}
                disabled={!input.trim() || busy}
                aria-label="Send"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-green text-white transition hover:bg-brand-greenDark disabled:opacity-40"
              >
                {busy ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] text-slate-400">
              AI-generated answers · For quotes, Victor confirms directly
            </p>
          </div>
        </div>
      )}
    </>
  );
}
