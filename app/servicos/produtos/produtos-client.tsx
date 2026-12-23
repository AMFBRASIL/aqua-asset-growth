"use client";

import Link from "next/link";
import {
  ChevronRight,
  Croissant,
  ExternalLink,
  MessageCircle,
  Pill,
  Pizza,
  Sandwich,
  ShoppingBasket,
  Sparkles,
  Truck,
  Wine,
} from "lucide-react";
import ServicosShell from "../servicos-shell";
import {
  SERVICOS_DISCLAIMER,
  servicoHrefReady,
  servicosParceiros,
  type ServicoParceiro,
} from "@/lib/servicos";

function ServiceIcon({ type }: { type: ServicoParceiro["icon"] }) {
  if (type === "bakery") return <Croissant className="h-3.5 w-3.5" strokeWidth={2} />;
  if (type === "burger") return <Sandwich className="h-3.5 w-3.5" strokeWidth={2} />;
  if (type === "pizza") return <Pizza className="h-3.5 w-3.5" strokeWidth={2} />;
  if (type === "drinks") return <Wine className="h-3.5 w-3.5" strokeWidth={2} />;
  if (type === "pharmacy") return <Pill className="h-3.5 w-3.5" strokeWidth={2} />;
  if (type === "market") return <ShoppingBasket className="h-3.5 w-3.5" strokeWidth={2} />;
  return <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />;
}

function shortHint(s: ServicoParceiro) {
  if (s.id === "selfmart") return "Ao lado do Salão de Jogos · ver produtos";
  if (s.id === "hamburgueria") return "Lanches · entrega · (15) 99796-9022";
  if (s.id === "pizzaria-lima") return "Pedido online · entrega";
  if (s.id === "pizzaria-djalma") return "Pizza · entrega · (15) 99784-5197";
  if (s.id === "padaria") return "Pães, lanches e bolos · entrega · (15) 99776-2019";
  if (s.id === "emporio-paruru") return "Vinhos, gelo e outros · entrega · (15) 99830-7719";
  if (s.id === "farmacia") return "Medicamentos · entrega · (15) 99777-3333";
  return s.headline;
}

export default function ProdutosClient() {
  return (
    <ServicosShell backHref="/servicos" backLabel="Voltar aos serviços">
      <section className="mx-auto max-w-lg px-5 pb-3 pt-6">
        <h1
          className="mb-1 text-2xl font-bold text-[#123D35]"
          style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
        >
          Alimentação da Região
        </h1>
        <p className="text-sm text-[#263238]/60">
          Selfmart no resort, além de hamburgueria, pizzarias, padaria, empório e farmácia.
        </p>
      </section>

      <section className="mx-auto max-w-lg px-4 pb-3">
        <div className="flex items-start gap-3 rounded-[1.25rem] border border-[#18B8B0]/25 bg-[#18B8B0]/10 px-4 py-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[0.95rem] bg-gradient-to-br from-[#18B8B0] to-[#123D35] text-white shadow-md">
            <Truck className="h-5 w-5" strokeWidth={1.75} />
          </span>
          <div className="min-w-0 pt-0.5">
            <p
              className="text-[15px] font-semibold text-[#123D35]"
              style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
            >
              Parceiros entregam no Aqua
            </p>
            <p className="mt-0.5 text-[13px] leading-snug text-[#263238]/60">
              No WhatsApp, a mensagem já informa que você está no Ibiunature Aqua Resort. O Selfmart
              fica no próprio resort.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-lg px-4 pb-8">
        <div className="overflow-hidden rounded-[1.35rem] border border-[#123D35]/08 bg-white shadow-[0_12px_32px_-18px_rgba(18,61,53,0.28)]">
          {servicosParceiros.map((servico, i) => {
            const ready = servicoHrefReady(servico);
            const className =
              "flex w-full items-center gap-4 px-4 py-[1.15rem] text-left transition active:bg-[#123D35]/05 " +
              (i < servicosParceiros.length - 1 ? "border-b border-[#123D35]/08" : "");

            const inner = (
              <>
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[1.05rem] shadow-md">
                  <img
                    src={servico.image}
                    alt={servico.imageAlt}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-1 right-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#123D35] text-white shadow">
                    <ServiceIcon type={servico.icon} />
                  </span>
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className="block truncate text-[17px] font-semibold tracking-tight text-[#123D35]"
                    style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
                  >
                    {servico.name}
                  </span>
                  <span className="mt-0.5 block truncate text-[13px] text-[#263238]/55">
                    {shortHint(servico)}
                  </span>
                </span>
                {servico.channel === "internal" ? (
                  <ChevronRight className="h-5 w-5 shrink-0 text-[#123D35]/28" />
                ) : servico.channel === "pedido" ? (
                  <ExternalLink className="h-5 w-5 shrink-0 text-[#18B8B0]" />
                ) : (
                  <MessageCircle className="h-5 w-5 shrink-0 text-[#25D366]" />
                )}
              </>
            );

            if (!ready) {
              return (
                <button key={servico.id} type="button" disabled className={className + " opacity-55"}>
                  {inner}
                </button>
              );
            }

            if (servico.internal || servico.channel === "internal") {
              return (
                <Link key={servico.id} href={servico.href} className={className}>
                  {inner}
                </Link>
              );
            }

            return (
              <a
                key={servico.id}
                href={servico.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {inner}
              </a>
            );
          })}
        </div>

        <p className="mt-4 px-1 text-center text-[11px] leading-relaxed text-[#263238]/45">
          {SERVICOS_DISCLAIMER}
        </p>
      </section>
    </ServicosShell>
  );
}
