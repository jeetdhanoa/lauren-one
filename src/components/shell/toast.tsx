"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LinOrb } from "@/components/brand/logo";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type Tone = "lin" | "emerald" | "amber" | "rose";

interface ToastItem {
  id: number;
  title: string;
  description?: string;
  tone: Tone;
  icon?: string; // lucide name; if omitted + tone lin → LIN orb
}

const toneRing: Record<Tone, string> = {
  lin: "ring-lin/30 text-lin-bright",
  emerald: "ring-emerald/30 text-emerald",
  amber: "ring-amber/30 text-amber",
  rose: "ring-rose/30 text-rose",
};

interface ToastContextValue {
  toast: (t: {
    title: string;
    description?: string;
    tone?: Tone;
    icon?: string;
  }) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const idRef = useRef(0);

  const toast = useCallback<ToastContextValue["toast"]>((t) => {
    const id = ++idRef.current;
    setItems((prev) => [...prev, { id, ...t, tone: t.tone ?? "lin" }].slice(-3));
    setTimeout(() => {
      setItems((prev) => prev.filter((i) => i.id !== id));
    }, 4200);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[70] flex flex-col items-center gap-2 p-4 sm:items-end sm:p-6">
        <AnimatePresence>
          {items.map((t) => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border border-line-strong bg-elevated/95 p-3.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            >
              <span
                className={cn(
                  "mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-white/[0.04] ring-1",
                  toneRing[t.tone]
                )}
              >
                {t.icon ? (
                  <Icon name={t.icon} size={16} />
                ) : t.tone === "lin" ? (
                  <LinOrb size={18} />
                ) : (
                  <Icon name="Check" size={16} />
                )}
              </span>
              <div className="min-w-0 flex-1 pt-0.5">
                <p className="text-[13px] font-medium leading-tight text-ink">{t.title}</p>
                {t.description && (
                  <p className="mt-1 text-[12px] leading-snug text-ink-3">{t.description}</p>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
