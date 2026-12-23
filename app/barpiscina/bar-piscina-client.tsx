"use client";

import { ExternalLink, UtensilsCrossed } from "lucide-react";
import { CARDAPIO_PEDIDO_URL } from "@/lib/cardapio";

export default function BarPiscinaClient() {
  function openCardapio(e: React.MouseEvent<HTMLAnchorElement>) {
    // Mesma aba: mais confiável em QR Code / WebViews do celular
    e.preventDefault();
    window.location.assign(CARDAPIO_PEDIDO_URL);
  }

  return (
    <div className="relative min-h-[100dvh]">
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/assets/churrasqueira-bar.jpg)" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#123D35]/55 via-[#123D35]/72 to-[#0a1f1c]/95"
        aria-hidden
      />

      <div className="relative z-20 mx-auto flex min-h-[100dvh] max-w-lg flex-col justify-end px-5 pb-12 pt-16">
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D7B77A]">
          Churrasqueira da piscina · QR Code
        </p>
        <h1
          className="mb-3 text-[2.15rem] font-bold leading-tight text-white"
          style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
        >
          Cardápio
          <span className="mt-1 block text-[#18B8B0]">Ibiunature Aqua</span>
        </h1>
        <p
          className="mb-8 max-w-sm text-[15px] leading-relaxed"
          style={{ color: "rgba(255,255,255,0.9)" }}
        >
          Bebidas, fritas e espetinhos na área da piscina. Abra o cardápio digital e faça seu pedido.
        </p>

        <a
          href={CARDAPIO_PEDIDO_URL}
          onClick={openCardapio}
          className="relative z-30 inline-flex min-h-[58px] w-full touch-manipulation items-center justify-center gap-2.5 rounded-2xl bg-[#18B8B0] px-5 text-[16px] font-bold text-white shadow-lg shadow-[#18B8B0]/35 transition active:scale-[0.98]"
        >
          <UtensilsCrossed className="pointer-events-none h-5 w-5" strokeWidth={2} />
          Acessar cardápio Ibiunature Aqua
          <ExternalLink className="pointer-events-none h-4 w-4 opacity-80" strokeWidth={2} />
        </a>

        <p className="mt-5 text-center text-[11px] text-white/45">
          Pedidos pelo cardápio digital · Unistays
        </p>
      </div>
    </div>
  );
}
