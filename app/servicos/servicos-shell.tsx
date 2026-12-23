"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Info, X } from "lucide-react";
import { SERVICOS_DISCLAIMER } from "@/lib/servicos";
import "./servicos.css";

type ServicosShellProps = {
  children: ReactNode;
  /** Se informado, mostra seta de voltar */
  backHref?: string;
  backLabel?: string;
};

export default function ServicosShell({
  children,
  backHref,
  backLabel = "Voltar",
}: ServicosShellProps) {
  const [infoOpen, setInfoOpen] = useState(false);

  return (
    <div className="servicos-page min-h-screen antialiased">
      <header className="servicos-glass sticky top-0 z-40">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3 px-5 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            {backHref ? (
              <Link
                href={backHref}
                aria-label={backLabel}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#123D35]/10 bg-white/80 text-[#123D35]"
              >
                <ArrowLeft className="h-4 w-4" />
              </Link>
            ) : null}
            <div className="min-w-0">
              <p
                className="truncate text-[15px] font-semibold tracking-wide text-[#123D35]"
                style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
              >
                IBIUNATURE AQUA
              </p>
              <p className="truncate text-[11px] text-[#263238]/60">Seu paraíso, ainda mais completo.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setInfoOpen(true)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#123D35]/10 bg-white/80 text-[#123D35] shadow-sm"
            aria-label="Informações"
          >
            <Info className="h-4 w-4 text-[#18B8B0]" />
          </button>
        </div>
      </header>

      {children}

      <AnimatePresence>
        {infoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#123D35]/45 p-4 backdrop-blur-sm sm:items-center"
            onClick={() => setInfoOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
            >
              <div className="mb-4 flex items-start justify-between">
                <h3
                  className="text-lg font-bold text-[#123D35]"
                  style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
                >
                  Concierge digital
                </h3>
                <button
                  type="button"
                  onClick={() => setInfoOpen(false)}
                  className="rounded-full bg-[#F8FAF8] p-2"
                  aria-label="Fechar"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mb-3 text-sm text-[#263238]/80">
                Atendimento, produtos de parceiros e manuais de funcionamento — tudo pelo celular.
              </p>
              <p className="rounded-xl bg-[#F8FAF8] p-3 text-xs text-[#263238]/75">{SERVICOS_DISCLAIMER}</p>
              <button
                type="button"
                onClick={() => setInfoOpen(false)}
                className="mt-5 w-full rounded-2xl bg-[#18B8B0] py-3.5 text-sm font-semibold text-white"
              >
                Entendi
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
