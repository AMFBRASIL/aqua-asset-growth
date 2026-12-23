"use client";

import { ChefHat, MessageCircle, Sparkles, Utensils } from "lucide-react";
import ServicosShell from "../servicos-shell";
import {
  COZINHA_SERVICOS,
  formatCozinhaPrice,
} from "@/lib/cozinha-servicos";
import { WHATSAPP_MESSAGES, whatsappCozinhaServico, whatsappUrl } from "@/lib/site";

function ServicoIcon({ id }: { id: string }) {
  if (id === "cafe") return <Utensils className="h-6 w-6" strokeWidth={1.75} />;
  if (id === "almoco") return <ChefHat className="h-6 w-6" strokeWidth={1.75} />;
  return <Sparkles className="h-6 w-6" strokeWidth={1.75} />;
}

export default function CozinhaClient() {
  const geralHref = whatsappUrl(WHATSAPP_MESSAGES.cozinha);

  return (
    <ServicosShell backHref="/servicos/produtos" backLabel="Voltar aos serviços">
      <section className="mx-auto max-w-lg px-5 pb-3 pt-6">
        <h1
          className="mb-1 text-2xl font-bold text-[#123D35]"
          style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
        >
          Cozinha e lavar louça
        </h1>
        <p className="text-sm text-[#263238]/60">
          Serviços no apartamento · solicite pelo WhatsApp
        </p>
      </section>

      <section className="mx-auto max-w-lg px-4 pb-4">
        <div className="overflow-hidden rounded-[1.35rem] border border-[#123D35]/08 bg-white shadow-[0_12px_32px_-18px_rgba(18,61,53,0.28)]">
          {COZINHA_SERVICOS.map((item, i) => (
            <a
              key={item.id}
              href={whatsappCozinhaServico(item.title, item.price)}
              target="_blank"
              rel="noopener noreferrer"
              className={
                "flex w-full items-center gap-4 px-4 py-[1.2rem] text-left transition active:bg-[#123D35]/05 " +
                (i < COZINHA_SERVICOS.length - 1 ? "border-b border-[#123D35]/08" : "")
              }
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[1.05rem] bg-gradient-to-br from-[#18B8B0] to-[#123D35] text-white shadow-md">
                <ServicoIcon id={item.id} />
              </span>
              <span className="min-w-0 flex-1">
                <span
                  className="block text-[16px] font-semibold leading-snug tracking-tight text-[#123D35]"
                  style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
                >
                  {item.title}
                </span>
                <span className="mt-0.5 block text-[13px] text-[#263238]/55">{item.hint}</span>
              </span>
              <span className="shrink-0 text-right">
                <span className="block text-[16px] font-bold tabular-nums text-[#123D35]">
                  {formatCozinhaPrice(item.price)}
                </span>
                <span className="mt-0.5 flex items-center justify-end gap-1 text-[11px] text-[#25D366]">
                  <MessageCircle className="h-3 w-3" />
                  Pedir
                </span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-lg px-4 pb-10">
        <a
          href={geralHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 text-[15px] font-semibold text-white shadow-md"
        >
          <MessageCircle className="h-5 w-5" />
          Falar no WhatsApp Concierge
        </a>
        <p className="mt-4 px-1 text-center text-[11px] leading-relaxed text-[#263238]/45">
          Valores por serviço · agende com antecedência conforme disponibilidade
        </p>
      </section>
    </ServicosShell>
  );
}
