"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Car,
  ExternalLink,
  MapPin,
  Mountain,
  Navigation,
  Waves,
  Wine,
} from "lucide-react";
import {
  ATRACOES_SITE_HERO,
  ATRACOES_SITE_INTRO,
  atracaoDirectionsUrl,
  atracoesSiteRegioes,
  formatAtracaoDistance,
} from "@/lib/atracoes-site";
import { AQUA_ADDRESS } from "@/lib/atracoes";

const regionIcons = {
  represa: Waves,
  "sao-roque": Wine,
  piedade: Mountain,
  ibiuna: MapPin,
} as const;

export default function AtracoesIbiunaClient() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero — brand first, full-bleed */}
      <section className="relative min-h-[78vh] flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${ATRACOES_SITE_HERO})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/60 to-foreground/30" />

        <div className="relative z-10 container mx-auto w-full px-6 pb-16 pt-8">
          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-2 text-primary-foreground/80 transition-colors hover:text-primary-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="font-body text-sm">Voltar ao site</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <p className="mb-3 font-display text-3xl tracking-wide text-primary-foreground md:text-5xl">
              Ibiunature Aqua
            </p>
            <p className="mb-5 font-body text-sm font-semibold uppercase tracking-[0.18em] text-accent md:text-base">
              Atrações perto de Ibiúna
            </p>
            <h1 className="mb-5 font-display text-3xl leading-tight text-primary-foreground md:text-4xl lg:text-5xl">
              Represa, vinhos e natureza a poucos minutos do clube
            </h1>
            <p className="mb-8 max-w-2xl font-body text-lg leading-relaxed text-primary-foreground/85 md:text-xl">
              {ATRACOES_SITE_INTRO}
            </p>
            <a
              href="#regioes"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-7 py-3.5 font-body font-bold text-accent-foreground transition-all hover:brightness-110"
            >
              Ver roteiros
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Region chips */}
      <section id="regioes" className="relative z-20 -mt-8 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-premium md:gap-4 md:p-5"
        >
          {atracoesSiteRegioes.map((regiao) => {
            const Icon = regionIcons[regiao.id as keyof typeof regionIcons] ?? MapPin;
            return (
              <a
                key={regiao.id}
                href={`#${regiao.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 font-body text-sm font-semibold text-foreground transition hover:border-primary/40 hover:bg-primary/5"
              >
                <Icon className="h-4 w-4 text-primary" />
                {regiao.title}
              </a>
            );
          })}
        </motion.div>
      </section>

      {/* Regions */}
      {atracoesSiteRegioes.map((regiao, ri) => {
        const Icon = regionIcons[regiao.id as keyof typeof regionIcons] ?? MapPin;
        const reverse = ri % 2 === 1;

        return (
          <section
            key={regiao.id}
            id={regiao.id}
            className={ri % 2 === 0 ? "bg-background py-16 md:py-20" : "bg-muted/50 py-16 md:py-20"}
          >
            <div className="container mx-auto px-6">
              <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
                <motion.div
                  initial={{ opacity: 0, x: reverse ? 20 : -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`relative overflow-hidden rounded-2xl border border-border shadow-premium ${
                    reverse ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={regiao.image}
                    alt={regiao.imageAlt}
                    className="h-[280px] w-full object-cover md:h-[420px]"
                    loading="lazy"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/80 to-transparent p-5 md:p-6">
                    <p className="font-display text-2xl text-primary-foreground md:text-3xl">
                      {regiao.title}
                    </p>
                    <p className="mt-1 font-body text-sm text-accent">{regiao.driveHint}</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: reverse ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={reverse ? "lg:order-1" : ""}
                >
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5">
                    <Icon className="h-4 w-4 text-primary" />
                    <span className="font-body text-xs font-semibold uppercase tracking-wider text-primary">
                      {regiao.subtitle}
                    </span>
                  </div>
                  <h2 className="mb-4 font-display text-3xl font-bold text-foreground md:text-4xl">
                    {regiao.title}
                  </h2>
                  <p className="mb-8 font-body text-lg leading-relaxed text-muted-foreground">
                    {regiao.lead}
                  </p>

                  <ul className="space-y-3">
                    {regiao.items.slice(0, 4).map((item) => (
                      <li
                        key={item.id}
                        className="flex items-start gap-3 rounded-xl border border-border bg-card p-3.5 shadow-card"
                      >
                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-body font-bold text-foreground">{item.name}</p>
                          <p className="mt-0.5 line-clamp-2 font-body text-sm text-muted-foreground">
                            {item.summary}
                          </p>
                          <p className="mt-1.5 inline-flex items-center gap-1 font-body text-xs font-semibold text-primary">
                            <Car className="h-3 w-3" />
                            {formatAtracaoDistance(item)} do Aqua
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              {/* Full attraction cards */}
              <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {regiao.items.map((item, i) => (
                  <motion.article
                    key={`${regiao.id}-${item.id}`}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04 }}
                    className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="mb-2 flex items-start justify-between gap-2">
                        <h3 className="font-body font-bold leading-snug text-foreground">
                          {item.name}
                        </h3>
                        <span className="shrink-0 rounded-full bg-primary/10 px-2 py-1 font-body text-[11px] font-semibold text-primary">
                          {formatAtracaoDistance(item)}
                        </span>
                      </div>
                      <p className="mb-4 flex-1 font-body text-sm leading-relaxed text-muted-foreground">
                        {item.summary}
                      </p>
                      <div className="mb-4 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-muted px-2.5 py-1 font-body text-[11px] text-foreground/75"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <a
                        href={atracaoDirectionsUrl(item.mapsQuery)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 font-body text-sm font-bold text-primary-foreground transition hover:brightness-110"
                      >
                        <Navigation className="h-4 w-4" />
                        Como chegar
                        <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                      </a>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* Origin note */}
      <section className="container mx-auto px-6 py-12">
        <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-6 text-center shadow-card md:p-8">
          <MapPin className="mx-auto mb-3 h-8 w-8 text-primary" />
          <h2 className="mb-2 font-display text-2xl font-bold text-foreground md:text-3xl">
            Partindo do Ibiunature Aqua
          </h2>
          <p className="mb-1 font-body text-muted-foreground">{AQUA_ADDRESS}</p>
          <p className="font-body text-sm text-muted-foreground/80">
            Distâncias e tempos aproximados de carro. Confirme horários e reservas antes de sair.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-gradient-nature opacity-95" />
        <div className="relative z-10 container mx-auto max-w-3xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4 font-display text-3xl font-bold text-primary-foreground md:text-4xl">
              Viva Ibiúna a partir do Aqua
            </h2>
            <p className="mb-10 font-body text-lg text-primary-foreground/80">
              Apartamento + clube completo — e a região inteira a um passeio de distância.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/conhecer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-10 py-5 font-body text-lg font-bold text-accent-foreground shadow-premium transition-all hover:scale-[1.02] hover:brightness-110"
              >
                Conhecer o clube
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/airbnb"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF5A5F] px-10 py-5 font-body text-lg font-bold text-white transition-all hover:brightness-110"
              >
                Reservar no Airbnb
              </Link>
              <Link
                href="/localizacao"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-primary-foreground/25 bg-primary-foreground/10 px-10 py-5 font-body text-lg font-semibold text-primary-foreground transition-all hover:bg-primary-foreground/20"
              >
                Ver localização
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
