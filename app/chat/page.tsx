"use client";

import { useEffect, useRef, useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const STORAGE_KEY = "sakoon-chat-history";

export default function ChatPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Heyyy! 🤍 this little corner was made with care, for you.",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
        }
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: "user", content: input.trim() };
    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage.content,
          history: updatedMessages,
        }),
      });

      const text = await res.text();
      let data: any = {};

      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        throw new Error("Server returned an invalid response.");
      }

      if (!res.ok) {
        throw new Error(data?.error || "Something went wrong.");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply || "I’m here with you.",
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#065f46_0%,_#022c22_45%,_#021c15_100%)] px-6 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-semibold">Talk to Sakoon</h1>
            <p className="mt-2 text-emerald-200">Share what is on your heart.</p>
          </div>

          <div className="flex gap-3">
            <a
              href="/"
              className="rounded-2xl border border-emerald-200/60 px-5 py-3 text-white hover:bg-white/10"
            >
              ← Back Home
            </a>
            <a
              href="/duas"
              className="rounded-2xl border border-emerald-200/60 px-5 py-3 text-white hover:bg-white/10"
            >
              Duas
            </a>
          </div>
        </div>

        <div className="mb-6 rounded-[2rem] border border-white/10 bg-white/10 p-4">
          <div className="max-h-[28rem] space-y-4 overflow-y-auto rounded-[1.5rem] bg-emerald-950/30 p-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-[1.5rem] px-5 py-4 leading-8 shadow-lg ${
                    message.role === "user"
                      ? "bg-white text-emerald-950"
                      : "bg-white/10 text-emerald-50 border border-white/10"
                  }`}
                >
                  <p className="mb-2 text-xs uppercase tracking-[0.2em] opacity-70">
                    {message.role === "user" ? "You" : "Sakoon"}
                  </p>
                  <p className="whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="max-w-[85%] rounded-[1.5rem] border border-white/10 bg-white/10 px-5 py-4 text-emerald-50">
                  <p className="mb-2 text-xs uppercase tracking-[0.2em] opacity-70">
                    Sakoon
                  </p>
                  <p>Typing gently...</p>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/10 p-5">
          <div className="mb-4 rounded-2xl bg-emerald-900/50 p-4 text-emerald-100">
            Heyyy! 🤍 this little corner was made with care, for you.
          </div>

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type anything... how you feel, what happened today, or what is sitting on your heart."
            className="min-h-36 w-full rounded-2xl border border-emerald-700 bg-emerald-950 px-4 py-4 text-white outline-none"
          />

          <div className="mt-4 flex flex-wrap gap-4">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="rounded-2xl bg-white px-6 py-3 font-semibold text-emerald-950 transition hover:scale-[1.02] disabled:opacity-60"
            >
              {loading ? "Thinking..." : "Get Gentle Support"}
            </button>

            <button
              onClick={() => {
                const starter = [
                  {
                    role: "assistant" as const,
                    content: "Heyyy! 🤍 this little corner was made with care, for you.",
                  },
                ];
                setMessages(starter);
                localStorage.setItem(STORAGE_KEY, JSON.stringify(starter));
                setInput("");
                setError("");
              }}
              className="rounded-2xl border border-emerald-200/60 px-6 py-3 text-white hover:bg-white/10"
            >
              Clear
            </button>
          </div>

          {error && (
            <div className="mt-5 rounded-2xl border border-red-400/30 bg-red-500/10 p-4 text-red-200">
              {error}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}