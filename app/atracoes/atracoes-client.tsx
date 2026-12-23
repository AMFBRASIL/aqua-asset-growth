"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Car, ChevronDown, ExternalLink, MapPin, Mountain, Navigation, Waves, Wine } from "lucide-react";
import ServicosShell from "../servicos/servicos-shell";
import {
  ATRACOES_DISCLAIMER,
  ATRACOES_INTRO,
  atracaoDirectionsUrl,
  atracaoEmbedUrl,
  atracoesRegioes,
  formatAtracaoDistance,
  type Atracao,
  type AtracaoRegiao,
} from "@/lib/atracoes";

const regionIcon = {
  represa: Waves,
  "sao-roque": Wine,
  piedade: Mountain,
  ibiuna: MapPin,
} as const;

function AtracaoCard({
  item,
  last,
}: {
  item: Atracao;
  last: boolean;
}) {
  const [mapOpen, setMapOpen] = useState(false);
  const directionsUrl = atracaoDirectionsUrl(item.mapsQuery);
  const embedUrl = atracaoEmbedUrl(item.mapsQuery);

  return (
    <article className={last ? "px-4 py-[1.15rem]" : "border-b border-[#123D35]/08 px-4 py-[1.15rem]"}>
      <div className="flex items-start justify-between gap-3">
        <h2
          className="min-w-0 flex-1 text-[16px] font-semibold leading-snug tracking-tight text-[#123D35]"
          style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
        >
          {item.name}
        </h2>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#123D35]/06 px-2.5 py-1 text-[11px] font-semibold text-[#123D35]">
          <Car className="h-3 w-3 text-[#18B8B0]" strokeWidth={2.5} />
          {formatAtracaoDistance(item)}
        </span>
      </div>

      <p className="mt-1.5 text-[13px] leading-relaxed text-[#263238]/65">{item.summary}</p>

      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-[#F8FAF8] px-2.5 py-1 text-[11px] font-medium text-[#123D35]/75"
          >
            {tag}
          </span>
        ))}
      </div>

      {item.tip ? (
        <p className="mt-2.5 text-[12px] leading-snug text-[#18B8B0]">{item.tip}</p>
      ) : null}

      <div className="mt-3.5 flex gap-2">
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#18B8B0] px-3 text-[13px] font-semibold text-white shadow-sm shadow-[#18B8B0]/25 transition active:scale-[0.98]"
        >
          <Navigation className="h-4 w-4" strokeWidth={2.25} />
          Como chegar
          <ExternalLink className="h-3.5 w-3.5 opacity-80" strokeWidth={2} />
        </a>
        <button
          type="button"
          onClick={() => setMapOpen((v) => !v)}
          aria-expanded={mapOpen}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#123D35]/12 bg-white px-3.5 text-[13px] font-semibold text-[#123D35] transition active:bg-[#123D35]/05"
        >
          Mapa
          <ChevronDown
            className={"h-4 w-4 transition " + (mapOpen ? "rotate-180" : "")}
            strokeWidth={2.25}
          />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {mapOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <div className="mt-3 overflow-hidden rounded-xl border border-[#123D35]/10 bg-[#F8FAF8]">
              <iframe
                title={`Rota do Ibiunature Aqua até ${item.name}`}
                src={embedUrl}
                className="h-52 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <p className="px-3 py-2 text-center text-[10px] text-[#263238]/45">
                Rota de carro a partir do Ibiunature Aqua · Paruru
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </article>
  );
}

export default function AtracoesClient() {
  const [activeId, setActiveId] = useState<AtracaoRegiao["id"]>(atracoesRegioes[0].id);
  const active = atracoesRegioes.find((r) => r.id === activeId) ?? atracoesRegioes[0];
  const ActiveIcon = regionIcon[active.id as keyof typeof regionIcon] ?? MapPin;

  return (
    <ServicosShell backHref="/servicos" backLabel="Voltar aos serviços">
      <section className="mx-auto max-w-lg px-5 pb-3 pt-6">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#18B8B0]">
          Perto do Aqua
        </p>
        <h1
          className="mb-1 text-2xl font-bold text-[#123D35]"
          style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
        >
          Atrações da região
        </h1>
        <p className="text-sm leading-relaxed text-[#263238]/60">{ATRACOES_INTRO}</p>
      </section>

      <section className="mx-auto max-w-lg px-4 pb-3">
        <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {atracoesRegioes.map((regiao) => {
            const Icon = regionIcon[regiao.id as keyof typeof regionIcon] ?? MapPin;
            const selected = regiao.id === activeId;
            return (
              <button
                key={regiao.id}
                type="button"
                onClick={() => setActiveId(regiao.id)}
                className={
                  "inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2.5 text-[13px] font-semibold transition " +
                  (selected
                    ? "border-[#123D35] bg-[#123D35] text-white shadow-md"
                    : "border-[#123D35]/12 bg-white text-[#123D35] active:bg-[#123D35]/05")
                }
              >
                <Icon className="h-4 w-4" strokeWidth={2} />
                {regiao.title}
              </button>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-lg px-4 pb-2">
        <div className="mb-4 flex items-start gap-3 rounded-[1.25rem] border border-[#18B8B0]/20 bg-gradient-to-br from-[#18B8B0]/10 to-transparent px-4 py-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[0.95rem] bg-gradient-to-br from-[#18B8B0] to-[#123D35] text-white shadow-md">
            <ActiveIcon className="h-5 w-5" strokeWidth={1.75} />
          </span>
          <div className="min-w-0 pt-0.5">
            <p
              className="text-[16px] font-semibold text-[#123D35]"
              style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
            >
              {active.title}
            </p>
            <p className="mt-0.5 text-[13px] leading-snug text-[#263238]/55">{active.subtitle}</p>
            <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#D7B77A]">
              {active.driveHint}
            </p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden rounded-[1.35rem] border border-[#123D35]/08 bg-white shadow-[0_12px_32px_-18px_rgba(18,61,53,0.22)]"
          >
            {active.items.map((item, i) => (
              <AtracaoCard key={item.id} item={item} last={i === active.items.length - 1} />
            ))}
          </motion.div>
        </AnimatePresence>

        <p className="mt-5 px-1 pb-10 text-center text-[11px] leading-relaxed text-[#263238]/45">
          {ATRACOES_DISCLAIMER}
        </p>
      </section>
    </ServicosShell>
  );
}
