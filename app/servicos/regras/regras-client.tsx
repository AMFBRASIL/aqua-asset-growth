"use client";

import { Ban, Check } from "lucide-react";
import ServicosShell from "../servicos-shell";
import { regrasNaoPode, regrasPode } from "@/lib/regras";

export default function RegrasClient() {
  return (
    <ServicosShell backHref="/servicos" backLabel="Voltar aos serviços">
      <section className="mx-auto max-w-lg px-5 pb-3 pt-6">
        <h1
          className="mb-1 text-2xl font-bold text-[#123D35]"
          style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
        >
          Regras da estadia
        </h1>
        <p className="text-sm text-[#263238]/60">
          O que pode e o que não pode no Ibiunature Aqua — leitura rápida.
        </p>
      </section>

      <section className="mx-auto max-w-lg px-4 pb-4">
        <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#b42318]">
          Não pode
        </p>
        <div className="overflow-hidden rounded-[1.35rem] border border-[#b42318]/15 bg-white shadow-[0_12px_32px_-18px_rgba(180,35,24,0.18)]">
          {regrasNaoPode.map((item, i) => (
            <div
              key={item.id}
              className={
                "flex items-center gap-4 px-4 py-[1.15rem] " +
                (i < regrasNaoPode.length - 1 ? "border-b border-[#123D35]/08" : "")
              }
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[1.05rem] bg-gradient-to-br from-[#c0392b] to-[#7a271a] text-white shadow-md">
                <Ban className="h-6 w-6" strokeWidth={2} />
              </span>
              <span className="min-w-0 flex-1">
                <span
                  className="block text-[16px] font-semibold leading-snug tracking-tight text-[#123D35]"
                  style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
                >
                  {item.title}
                </span>
                <span className="mt-0.5 block text-[13px] leading-snug text-[#263238]/55">
                  {item.hint}
                </span>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-lg px-4 pb-10">
        <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0f766e]">
          Pode
        </p>
        <div className="overflow-hidden rounded-[1.35rem] border border-[#18B8B0]/20 bg-white shadow-[0_12px_32px_-18px_rgba(18,61,53,0.22)]">
          {regrasPode.map((item, i) => (
            <div
              key={item.id}
              className={
                "flex items-center gap-4 px-4 py-[1.15rem] " +
                (i < regrasPode.length - 1 ? "border-b border-[#123D35]/08" : "")
              }
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[1.05rem] bg-gradient-to-br from-[#18B8B0] to-[#123D35] text-white shadow-md">
                <Check className="h-6 w-6" strokeWidth={2.5} />
              </span>
              <span className="min-w-0 flex-1">
                <span
                  className="block text-[16px] font-semibold leading-snug tracking-tight text-[#123D35]"
                  style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
                >
                  {item.title}
                </span>
                <span className="mt-0.5 block text-[13px] leading-snug text-[#263238]/55">
                  {item.hint}
                </span>
              </span>
            </div>
          ))}
        </div>

        <p className="mt-5 px-1 text-center text-[11px] leading-relaxed text-[#263238]/45">
          Resumo das regras da estadia · o termo completo fica no check-in digital
        </p>
      </section>
    </ServicosShell>
  );
}
