"use client";

import Link from "next/link";
import { DoorOpen, LogOut } from "lucide-react";
import ServicosShell from "../servicos-shell";

const options = [
  {
    id: "entrada",
    title: "Estou entrando",
    hint: "Check-in digital · regras e assinatura do termo",
    href: "/checkin",
    icon: DoorOpen,
    accent: "from-[#18B8B0] to-[#123D35]",
  },
  {
    id: "saida",
    title: "Estou saindo",
    hint: "Check-out · feedback da estadia",
    href: "/checkout",
    icon: LogOut,
    accent: "from-[#123D35] to-[#2a6b5e]",
  },
] as const;

export default function EntradaSaidaClient() {
  return (
    <ServicosShell backHref="/servicos" backLabel="Voltar aos serviços">
      <section className="mx-auto max-w-lg px-5 pb-3 pt-6">
        <h1
          className="mb-1 text-2xl font-bold text-[#123D35]"
          style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
        >
          Entrada ou Saída
        </h1>
        <p className="text-sm text-[#263238]/60">Escolha a opção da sua situação agora.</p>
      </section>

      <section className="mx-auto max-w-lg space-y-4 px-4 pb-10">
        {options.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              href={item.href}
              className="block overflow-hidden rounded-[1.5rem] border border-[#123D35]/10 bg-white shadow-[0_14px_36px_-20px_rgba(18,61,53,0.35)] transition active:scale-[0.99]"
            >
              <div className={`bg-gradient-to-br ${item.accent} px-5 pb-8 pt-7 text-white`}>
                <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-[1.2rem] bg-white/15 backdrop-blur-sm">
                  <Icon className="h-8 w-8" strokeWidth={1.75} />
                </span>
                <p
                  className="text-[1.55rem] font-bold leading-tight"
                  style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
                >
                  {item.title}
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-white/80">{item.hint}</p>
              </div>
            </Link>
          );
        })}
      </section>
    </ServicosShell>
  );
}
