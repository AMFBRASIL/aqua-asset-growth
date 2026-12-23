"use client";

import { Facebook, Instagram } from "lucide-react";
import ServicosShell from "../servicos-shell";
import {
  FACEBOOK_LABEL,
  FACEBOOK_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
} from "@/lib/site";

const redes = [
  {
    id: "instagram",
    title: "Instagram",
    hint: `@${INSTAGRAM_HANDLE}`,
    href: INSTAGRAM_URL,
    icon: Instagram,
    accent: "from-[#E1306C] to-[#833AB4]",
  },
  {
    id: "facebook",
    title: "Facebook",
    hint: FACEBOOK_LABEL,
    href: FACEBOOK_URL,
    icon: Facebook,
    accent: "from-[#1877F2] to-[#0b5fcc]",
  },
] as const;

export default function RedesClient() {
  return (
    <ServicosShell backHref="/servicos" backLabel="Voltar aos serviços">
      <section className="mx-auto max-w-lg px-5 pb-3 pt-6">
        <h1
          className="mb-1 text-2xl font-bold text-[#123D35]"
          style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
        >
          Redes sociais
        </h1>
        <p className="text-sm text-[#263238]/60">
          Acompanhe novidades, fotos e dicas da Ibiunature Aqua.
        </p>
      </section>

      <section className="mx-auto max-w-lg px-4 pb-10">
        <div className="overflow-hidden rounded-[1.35rem] border border-[#123D35]/08 bg-white shadow-[0_12px_32px_-18px_rgba(18,61,53,0.28)]">
          {redes.map((item, i) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  "flex w-full items-center gap-4 px-4 py-[1.25rem] text-left transition active:bg-[#123D35]/05 " +
                  (i < redes.length - 1 ? "border-b border-[#123D35]/08" : "")
                }
              >
                <span
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-[1.05rem] bg-gradient-to-br ${item.accent} text-white shadow-md`}
                >
                  <Icon className="h-7 w-7" strokeWidth={1.75} />
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className="block text-[17px] font-semibold tracking-tight text-[#123D35]"
                    style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
                  >
                    {item.title}
                  </span>
                  <span className="mt-0.5 block text-[13px] text-[#263238]/55">{item.hint}</span>
                </span>
              </a>
            );
          })}
        </div>

        <p className="mt-5 px-1 text-center text-[11px] leading-relaxed text-[#263238]/45">
          Instagram @{INSTAGRAM_HANDLE} · Facebook {FACEBOOK_LABEL}
        </p>
      </section>
    </ServicosShell>
  );
}
