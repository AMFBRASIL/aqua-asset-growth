"use client";

import { useMemo } from "react";
import { Headphones, LogIn, UserPlus } from "lucide-react";
import {
  SELFMART_COPY,
  SELFMART_LOGIN_URL,
  SELFMART_REGISTER_URL,
  selfmartWhatsAppSupport,
} from "@/lib/selfmart";

const actions = [
  {
    id: "primeiro",
    title: "Primeiro acesso",
    hint: "Novo cadastro no app Selfmart",
    icon: UserPlus,
    accent: "from-[#18B8B0] to-[#123D35]",
    href: SELFMART_REGISTER_URL,
  },
  {
    id: "cliente",
    title: "Já sou cliente",
    hint: "Entrar na sua conta",
    icon: LogIn,
    accent: "from-[#123D35] to-[#18B8B0]",
    href: SELFMART_LOGIN_URL,
  },
  {
    id: "suporte",
    title: "Suporte Atendimento",
    hint: "WhatsApp · Cristiano (11) 92006-9049",
    icon: Headphones,
    accent: "from-[#123D35] to-[#2a6b5e]",
    href: "support" as const,
  },
] as const;

export default function SelfmartClient() {
  const supportUrl = useMemo(() => selfmartWhatsAppSupport(), []);

  return (
    <div className="min-h-screen bg-[#F8FAF8]">
      <header className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/assets/selfmart.jpg)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#123D35]/45 via-[#123D35]/75 to-[#123D35]" />
        <div className="relative z-10 mx-auto max-w-lg px-5 pb-9 pt-12">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D7B77A]">
            Ibiunature Aqua · Mini mercado
          </p>
          <h1
            className="mb-3 text-[2rem] font-bold leading-tight text-white"
            style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
          >
            {SELFMART_COPY.welcome}
          </h1>
          <p
            className="max-w-md text-[15px] leading-relaxed"
            style={{ color: "rgba(255,255,255,0.92)" }}
          >
            {SELFMART_COPY.intro}
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-lg px-4 pb-10 pt-5">
        <p className="mb-4 px-1 text-center text-[13px] leading-relaxed text-[#263238]/65">
          {SELFMART_COPY.hint}
        </p>

        <div className="overflow-hidden rounded-[1.35rem] border border-[#123D35]/08 bg-white shadow-[0_12px_32px_-18px_rgba(18,61,53,0.28)]">
          {actions.map((item, i) => {
            const Icon = item.icon;
            const href = item.href === "support" ? supportUrl : item.href;
            const className =
              "flex w-full items-center gap-4 px-4 py-[1.25rem] text-left transition active:bg-[#123D35]/05 " +
              (i < actions.length - 1 ? "border-b border-[#123D35]/08" : "");

            return (
              <a
                key={item.id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                <span
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-[1.05rem] bg-gradient-to-br ${item.accent} text-white shadow-md`}
                >
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className="block text-[17px] font-semibold tracking-tight text-[#123D35]"
                    style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
                  >
                    {item.title}
                  </span>
                  <span className="mt-0.5 block text-[13px] text-[#263238]/55">{item.hint}</span>
                </span>
              </a>
            );
          })}
        </div>

        <p className="mt-6 px-2 text-center text-[11px] leading-relaxed text-[#263238]/40">
          Compras somente pelo app Selfmart · página exclusiva do QR Code do mini mercado
        </p>
      </main>
    </div>
  );
}
