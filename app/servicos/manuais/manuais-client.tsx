"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MessageCircle, Play } from "lucide-react";
import ServicosShell from "../servicos-shell";
import { manuaisFuncionamento, manualVideoReady } from "@/lib/manuais";
import { WHATSAPP_MESSAGES, whatsappUrl } from "@/lib/site";

export default function ManuaisClient() {
  const [openId, setOpenId] = useState<string | null>(manuaisFuncionamento[0]?.id ?? null);
  const conciergeHref = whatsappUrl(WHATSAPP_MESSAGES.concierge);

  return (
    <ServicosShell backHref="/servicos" backLabel="Voltar aos serviços">
      <section className="mx-auto max-w-lg px-5 pb-3 pt-6">
        <h1
          className="mb-1 text-2xl font-bold text-[#123D35]"
          style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
        >
          Dúvidas de funcionamento
        </h1>
        <p className="text-sm text-[#263238]/60">
          Manuais rápidos · vídeos no YouTube Ibiunature Aqua
        </p>
      </section>

      <section className="mx-auto max-w-lg px-4 pb-4">
        <div className="overflow-hidden rounded-[1.35rem] border border-[#123D35]/08 bg-white shadow-[0_12px_32px_-18px_rgba(18,61,53,0.28)]">
          {manuaisFuncionamento.map((item, i) => {
            const open = openId === item.id;
            const hasVideo = manualVideoReady(item);

            return (
              <div
                key={item.id}
                className={i < manuaisFuncionamento.length - 1 ? "border-b border-[#123D35]/08" : ""}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : item.id)}
                  className="flex w-full items-center gap-3 px-4 py-4 text-left active:bg-[#123D35]/04"
                  aria-expanded={open}
                >
                  <span className="min-w-0 flex-1">
                    <span
                      className="block text-[16px] font-semibold text-[#123D35]"
                      style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
                    >
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-[13px] text-[#263238]/55">{item.summary}</span>
                  </span>
                  {hasVideo ? (
                    <span className="mr-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#FF0000]/10 text-[#FF0000]">
                      <Play className="h-3.5 w-3.5 fill-current" />
                    </span>
                  ) : null}
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#123D35]/35 transition-transform ${open ? "rotate-180" : ""}`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-3 px-4 pb-4">
                        <p className="text-sm leading-relaxed text-[#263238]/75">{item.body}</p>

                        {hasVideo ? (
                          <a
                            href={item.youtubeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FF0000] px-4 py-3.5 text-[15px] font-semibold text-white shadow-sm active:scale-[0.99]"
                          >
                            <Play className="h-5 w-5 fill-current" />
                            Assistir vídeo no YouTube
                          </a>
                        ) : (
                          <button
                            type="button"
                            disabled
                            className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-2xl bg-[#123D35]/20 px-4 py-3.5 text-[15px] font-semibold text-[#123D35]/55"
                          >
                            <Play className="h-5 w-5" />
                            Vídeo em breve
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-lg px-4 pb-10">
        <a
          href={conciergeHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-4 text-[15px] font-semibold text-white shadow-md active:scale-[0.99]"
        >
          <MessageCircle className="h-5 w-5" />
          Ainda com dúvida? Concierge no WhatsApp
        </a>
      </section>
    </ServicosShell>
  );
}
