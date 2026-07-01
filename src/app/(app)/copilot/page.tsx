"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { suggestedPrompts, answerFor, type CannedResponse, type FollowUp } from "@/lib/data/copilot";
import { AnimatedBlock } from "./response-blocks";
import { Icon } from "@/components/ui/icon";
import { LinOrb } from "@/components/brand/logo";
import { user } from "@/lib/data/home";
import { cn } from "@/lib/utils";
import { ArrowUp, ArrowUpRight, CornerDownLeft, Sparkles } from "lucide-react";

type Msg =
  | { id: number; role: "user"; text: string }
  | {
      id: number;
      role: "lin";
      phase: "thinking" | "answered";
      summary: string;
      response: CannedResponse;
      followUps: FollowUp[];
    };

const thinkingStates = [
  "Searching 142 meetings & 38 deals…",
  "Reading Customer 360 & Deal IQ…",
  "Cross-referencing competitor signals…",
  "Synthesizing across Lauren's knowledge…",
];

function Thinking() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % thinkingStates.length), 700);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="flex items-center gap-3">
      <span className="relative flex size-7 items-center justify-center">
        <span className="absolute inset-0 animate-[pulse-soft_1.4s_ease-in-out_infinite] rounded-full bg-lin/30 blur-md" />
        <LinOrb size={22} />
      </span>
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3 }}
          className="text-[13px] text-ink-3"
        >
          {thinkingStates[i]}
        </motion.span>
      </AnimatePresence>
      <span className="flex gap-1">
        {[0, 1, 2].map((d) => (
          <motion.span
            key={d}
            className="size-1.5 rounded-full bg-lin-bright"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1, repeat: Infinity, delay: d * 0.2 }}
          />
        ))}
      </span>
    </div>
  );
}

function useTypewriter(text: string, active: boolean, speed = 18) {
  const [out, setOut] = useState("");
  useEffect(() => {
    if (!active) return;
    setOut("");
    const words = text.split(" ");
    let i = 0;
    const t = setInterval(() => {
      i++;
      setOut(words.slice(0, i).join(" "));
      if (i >= words.length) clearInterval(t);
    }, speed * 2.4);
    return () => clearInterval(t);
  }, [text, active, speed]);
  return out;
}

function RichSummary({ body }: { body: string }) {
  const parts = body.split(/(\*\*[^*]+\*\*)/g);
  return (
    <p className="text-[15px] leading-relaxed text-ink">
      {parts.map((p, i) =>
        p.startsWith("**") && p.endsWith("**") ? (
          <strong key={i} className="font-semibold text-gradient-lin">
            {p.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </p>
  );
}

function LinAnswer({
  msg,
  onFollow,
}: {
  msg: Extract<Msg, { role: "lin" }>;
  onFollow: (fu: FollowUp) => void;
}) {
  const answered = msg.phase === "answered";
  const typed = useTypewriter(msg.summary, answered);
  const [showBlocks, setShowBlocks] = useState(false);
  const [showFollow, setShowFollow] = useState(false);
  useEffect(() => {
    if (!answered) return;
    const t1 = setTimeout(() => setShowBlocks(true), Math.min(msg.summary.length * 12, 1100));
    const t2 = setTimeout(
      () => setShowFollow(true),
      Math.min(msg.summary.length * 12, 1100) + msg.response.blocks.length * 120 + 300
    );
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [answered, msg.summary, msg.response.blocks.length]);

  if (!answered) {
    return (
      <div className="py-1">
        <Thinking />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <span className="mt-0.5 shrink-0">
          <LinOrb size={26} />
        </span>
        <div className="flex-1 pt-0.5">
          <RichSummary body={typed || msg.summary} />
        </div>
      </div>
      {showBlocks && (
        <div className="space-y-3 pl-0 sm:pl-[38px]">
          {msg.response.blocks.map((b, i) => (
            <AnimatedBlock key={i} block={b} index={i} />
          ))}
        </div>
      )}
      {showFollow && msg.followUps.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="pl-0 sm:pl-[38px]"
        >
          <p className="mb-2 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-4">
            <Sparkles size={11} className="text-lin-bright" /> Continue
          </p>
          <div className="flex flex-wrap gap-2">
            {msg.followUps.map((fu) => (
              <button
                key={fu.label}
                onClick={() => onFollow(fu)}
                className="group inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-[12.5px] text-ink-2 transition-colors hover:border-lin/40 hover:bg-lin/[0.08] hover:text-ink"
              >
                {fu.href ? (
                  <ArrowUpRight size={13} className="text-lin-bright" />
                ) : (
                  <CornerDownLeft size={13} className="text-lin-bright" />
                )}
                {fu.label}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default function CopilotPage() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const idRef = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const started = messages.length > 0;

  const send = useCallback((query: string) => {
    const q = query.trim();
    if (!q) return;
    setInput("");
    const { summary, response, followUps } = answerFor(q);
    const userId = ++idRef.current;
    const linId = ++idRef.current;
    setMessages((m) => [
      ...m,
      { id: userId, role: "user", text: q },
      { id: linId, role: "lin", phase: "thinking", summary, response, followUps },
    ]);
    setTimeout(() => {
      setMessages((m) =>
        m.map((msg) => (msg.id === linId && msg.role === "lin" ? { ...msg, phase: "answered" } : msg))
      );
    }, 1700);
  }, []);

  const onFollow = useCallback(
    (fu: FollowUp) => {
      if (fu.href) router.push(fu.href);
      else send(fu.ask ?? fu.label);
    },
    [router, send]
  );

  // Connected workflows: a deep-link (?q=) or a `lin:ask` event from anywhere
  // (command palette, meeting prep, home) starts a live conversation here.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (q) {
      send(q);
      window.history.replaceState({}, "", "/copilot");
    }
    const onAsk = (e: Event) => {
      const detail = (e as CustomEvent<{ query: string }>).detail;
      if (detail?.query) send(detail.query);
    };
    window.addEventListener("lin:ask", onAsk);
    return () => window.removeEventListener("lin:ask", onAsk);
  }, [send]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex min-h-[calc(100vh-9rem)] flex-col">
      {!started ? (
          /* ---------- WELCOME ---------- */
          <motion.div
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-1 flex-col items-center justify-center px-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative mb-7"
            >
              <div className="absolute inset-0 -z-10 animate-[pulse-soft_4s_ease-in-out_infinite] rounded-full bg-lin/25 blur-2xl" />
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
                <LinOrb size={64} />
              </motion.div>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="text-center text-[25px] font-semibold tracking-[-0.02em] text-ink sm:text-[30px]"
            >
              Good morning, {user.name}.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="mt-2 max-w-md text-center text-[15px] text-ink-3"
            >
              Ask LIN anything about your customers, deals, renewals, or competitors. It knows
              everything Lauren knows.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.6 }}
              className="mt-9 w-full max-w-2xl"
            >
              <SearchBar value={input} onChange={setInput} onSend={() => send(input)} autoFocus />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-7 grid w-full max-w-2xl grid-cols-1 gap-2.5 sm:grid-cols-2"
            >
              {suggestedPrompts.map((p, i) => (
                <motion.button
                  key={p.text}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.05, duration: 0.4 }}
                  onClick={() => send(p.text)}
                  className="card-surface card-hover group flex items-center gap-3 rounded-xl px-4 py-3 text-left"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-lin/10 text-lin-bright transition-colors group-hover:bg-lin/20">
                    <Icon name={p.icon} size={15} />
                  </span>
                  <span className="flex-1 text-[13px] font-medium text-ink-2 group-hover:text-ink">{p.text}</span>
                  <span className="text-[10px] font-medium uppercase tracking-wider text-ink-4">{p.category}</span>
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
        ) : (
          /* ---------- CONVERSATION ---------- */
          <motion.div key="convo" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-1 flex-col">
            <div ref={scrollRef} className="no-scrollbar flex-1 overflow-y-auto pb-4">
              <div className="mx-auto max-w-3xl space-y-8 py-2">
                {messages.map((m) =>
                  m.role === "user" ? (
                    <motion.div
                      key={m.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-end"
                    >
                      <div className="max-w-[80%] rounded-2xl rounded-br-md bg-gradient-to-br from-lin to-lin-deep px-4 py-2.5 text-[14px] font-medium text-white shadow-[0_8px_24px_-10px_rgba(124,108,255,0.7)]">
                        {m.text}
                      </div>
                    </motion.div>
                  ) : (
                    <LinAnswer key={m.id} msg={m} onFollow={onFollow} />
                  )
                )}
              </div>
            </div>

            {/* Sticky input */}
            <div className="sticky bottom-0 mt-auto bg-gradient-to-t from-base via-base to-transparent pb-1 pt-4">
              <div className="mx-auto max-w-3xl">
                <div className="mb-2.5 flex gap-2 overflow-x-auto no-scrollbar">
                  {suggestedPrompts.slice(0, 4).map((p) => (
                    <button
                      key={p.text}
                      onClick={() => send(p.text)}
                      className="flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-[11.5px] text-ink-3 transition-colors hover:border-line-strong hover:text-ink-2"
                    >
                      <Icon name={p.icon} size={12} className="text-lin-bright" />
                      {p.text}
                    </button>
                  ))}
                </div>
                <SearchBar value={input} onChange={setInput} onSend={() => send(input)} />
              </div>
            </div>
          </motion.div>
        )}
    </div>
  );
}

function SearchBar({
  value,
  onChange,
  onSend,
  autoFocus,
}: {
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
  autoFocus?: boolean;
}) {
  return (
    <div className="group relative flex items-end gap-2 rounded-2xl border border-line-strong bg-surface/90 p-2 pl-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-colors focus-within:border-lin/40 focus-within:ring-1 focus-within:ring-lin/30">
      <Sparkles size={17} className="mb-2 shrink-0 text-lin-bright" />
      <textarea
        autoFocus={autoFocus}
        rows={1}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            onSend();
          }
        }}
        placeholder="Ask LIN anything…"
        className="max-h-32 flex-1 resize-none bg-transparent py-2 text-[14.5px] text-ink placeholder:text-ink-4 focus:outline-none"
      />
      <button
        onClick={onSend}
        disabled={!value.trim()}
        className="grid size-9 shrink-0 place-items-center rounded-xl bg-lin text-white transition-all hover:bg-lin-bright disabled:bg-white/[0.06] disabled:text-ink-4"
      >
        <ArrowUp size={17} />
      </button>
    </div>
  );
}
