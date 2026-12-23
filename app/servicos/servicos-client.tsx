"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ChevronRight,
  Headphones,
  ShoppingBag,
  BookOpen,
  MessageCircle,
  DoorOpen,
  ShieldAlert,
  Share2,
  MapPinned,
} from "lucide-react";
import ServicosShell from "./servicos-shell";
import { WHATSAPP_MESSAGES, whatsappUrl } from "@/lib/site";

const menu = [
  {
    id: "entrada-saida",
    title: "Entrada ou Saída",
    hint: "Check-in ou check-out digital",
    icon: DoorOpen,
    href: "/servicos/entrada-saida",
    external: false,
    accent: "from-[#18B8B0] to-[#123D35]",
  },
  {
    id: "regras",
    title: "Regras",
    hint: "O que pode e o que não pode na estadia",
    icon: ShieldAlert,
    href: "/servicos/regras",
    external: false,
    accent: "from-[#c0392b] to-[#123D35]",
  },
  {
    id: "atracoes",
    title: "Atrações da região",
    hint: "Represa, São Roque, Piedade e Ibiúna",
    icon: MapPinned,
    href: "/atracoes",
    external: false,
    accent: "from-[#18B8B0] to-[#0f766e]",
  },
  {
    id: "concierge",
    title: "Atendimento Concierge",
    hint: "WhatsApp · ajuda durante a estadia",
    icon: Headphones,
    href: whatsappUrl(WHATSAPP_MESSAGES.concierge),
    external: true,
    accent: "from-[#123D35] to-[#18B8B0]",
  },
  {
    id: "produtos",
    title: "Alimentação da Região",
    hint: "Selfmart, lanches, pizza, padaria, empório e farmácia",
    icon: ShoppingBag,
    href: "/servicos/produtos",
    external: false,
    accent: "from-[#18B8B0] to-[#123D35]",
  },
  {
    id: "manuais",
    title: "Dúvidas de funcionamento",
    hint: "Manuais do apartamento e do clube",
    icon: BookOpen,
    href: "/servicos/manuais",
    external: false,
    accent: "from-[#123D35] to-[#2a6b5e]",
  },
  {
    id: "redes",
    title: "Redes sociais",
    hint: "Instagram e Facebook",
    icon: Share2,
    href: "/servicos/redes",
    external: false,
    accent: "from-[#833AB4] to-[#E1306C]",
  },
] as const;

export default function ServicosClient() {
  return (
    <ServicosShell>
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/assets/localizacao-piscina.png)" }}
        />
        <div className="servicos-hero-gradient absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-lg px-5 pb-8 pt-8">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D7B77A]"
          >
            Concierge digital
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-2 text-[1.65rem] font-bold leading-tight text-white"
            style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
          >
            Como podemos ajudar?
          </motion.h1>
          <p className="text-sm text-white/80">Escolha uma opção abaixo.</p>
        </div>
      </section>

      <section className="mx-auto max-w-lg px-4 pb-8 pt-5">
        <div className="overflow-hidden rounded-[1.35rem] border border-[#123D35]/08 bg-white shadow-[0_12px_32px_-18px_rgba(18,61,53,0.28)]">
          {menu.map((item, i) => {
            const Icon = item.icon;
            const className =
              "flex w-full items-center gap-4 px-4 py-[1.2rem] text-left transition active:bg-[#123D35]/05 " +
              (i < menu.length - 1 ? "border-b border-[#123D35]/08" : "");

            const inner = (
              <>
                <span
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-[1.05rem] bg-gradient-to-br ${item.accent} text-white shadow-md`}
                >
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className="block text-[17px] font-semibold tracking-tight text-[#123D35]"
                    style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
                  >
                    {item.title}
                  </span>
                  <span className="mt-0.5 block truncate text-[13px] text-[#263238]/55">{item.hint}</span>
                </span>
                {item.external ? (
                  <MessageCircle className="h-5 w-5 shrink-0 text-[#25D366]" />
                ) : (
                  <ChevronRight className="h-5 w-5 shrink-0 text-[#123D35]/28" />
                )}
              </>
            );

            return item.external ? (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {inner}
              </a>
            ) : (
              <Link key={item.id} href={item.href} className={className}>
                {inner}
              </Link>
            );
          })}
        </div>

        <p className="mt-5 px-1 text-center text-[11px] leading-relaxed text-[#263238]/45">
          Entrada/Saída · Regras · Atrações · Concierge · Alimentação · Manuais · Redes
        </p>
      </section>
    </ServicosShell>
  );
}
