"use client";

import { useEffect, useMemo, useState } from "react";
import { MapPin, Search, Snowflake } from "lucide-react";
import ServicosShell from "../../servicos-shell";
import type { SelfmartProduct } from "@/lib/selfmart-catalog";

export default function SelfmartProdutosClient() {
  const [products, setProducts] = useState<SelfmartProduct[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/selfmart/products");
        const data = (await res.json()) as { products?: SelfmartProduct[]; error?: string };
        if (!res.ok) throw new Error(data.error || "Não foi possível carregar os produtos.");
        if (!cancelled) setProducts(data.products ?? []);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Não foi possível carregar os produtos.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [products, query]);

  return (
    <ServicosShell backHref="/servicos/produtos" backLabel="Voltar à alimentação">
      <section className="mx-auto max-w-lg px-5 pb-3 pt-6">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#18B8B0]">
          No próprio resort
        </p>
        <h1
          className="mb-1 text-2xl font-bold text-[#123D35]"
          style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
        >
          Mini Mercado Selfmart Aqua
        </h1>
        <p className="text-sm leading-relaxed text-[#263238]/60">
          Veja o que tem na loja e compre aqui mesmo, ao lado do Salão de Jogos.
        </p>
      </section>

      <section className="mx-auto max-w-lg px-4 pb-3">
        <div className="flex items-start gap-3 rounded-[1.25rem] border border-[#18B8B0]/25 bg-[#18B8B0]/10 px-4 py-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[0.95rem] bg-gradient-to-br from-[#18B8B0] to-[#123D35] text-white shadow-md">
            <MapPin className="h-5 w-5" strokeWidth={1.75} />
          </span>
          <div className="min-w-0 pt-0.5">
            <p
              className="text-[15px] font-semibold text-[#123D35]"
              style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
            >
              Compre no local
            </p>
            <p className="mt-0.5 text-[13px] leading-snug text-[#263238]/60">
              O Mini Mercado Selfmart Aqua fica ao lado do Salão de Jogos. Os itens abaixo podem ser
              comprados ali mesmo.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-lg px-4 pb-3">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#123D35]/40" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar produto"
            className="w-full rounded-2xl border border-[#123D35]/10 bg-white py-3 pl-10 pr-4 text-[15px] text-[#123D35] outline-none ring-[#18B8B0]/30 placeholder:text-[#263238]/40 focus:ring-2"
          />
        </label>
      </section>

      <section className="mx-auto max-w-lg px-4 pb-8">
        {loading ? (
          <p className="px-1 py-8 text-center text-sm text-[#263238]/55">Carregando produtos…</p>
        ) : error ? (
          <p className="rounded-2xl border border-[#b42318]/15 bg-white px-4 py-5 text-center text-sm text-[#b42318]">
            {error}
          </p>
        ) : (
          <>
            <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#123D35]/45">
              {filtered.length} {filtered.length === 1 ? "produto" : "produtos"}
            </p>
            <div className="overflow-hidden rounded-[1.35rem] border border-[#123D35]/08 bg-white shadow-[0_12px_32px_-18px_rgba(18,61,53,0.28)]">
              {filtered.map((product, i) => (
                <article
                  key={product.id}
                  className={
                    "flex items-center gap-3.5 px-4 py-3.5 " +
                    (i < filtered.length - 1 ? "border-b border-[#123D35]/08" : "")
                  }
                >
                  <span className="h-14 w-14 shrink-0 overflow-hidden rounded-[1.05rem] bg-[#F8FAF8] shadow-sm">
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    ) : null}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className="block text-[15px] font-semibold leading-snug tracking-tight text-[#123D35]"
                      style={{ fontFamily: "var(--font-servicos-display), sans-serif" }}
                    >
                      {product.name}
                    </span>
                    {product.description && product.description !== product.name ? (
                      <span className="mt-0.5 block truncate text-[12px] text-[#263238]/50">
                        {product.description}
                      </span>
                    ) : null}
                    {product.requiresRefrigeration ? (
                      <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#18B8B0]">
                        <Snowflake className="h-3 w-3" />
                        Refrigerado
                      </span>
                    ) : null}
                  </span>
                </article>
              ))}
            </div>
            {filtered.length === 0 ? (
              <p className="mt-4 text-center text-sm text-[#263238]/55">Nenhum produto encontrado.</p>
            ) : null}
          </>
        )}

        <p className="mt-5 px-1 text-center text-[11px] leading-relaxed text-[#263238]/45">
          Compra no Mini Mercado Selfmart Aqua, ao lado do Salão de Jogos.
        </p>
      </section>
    </ServicosShell>
  );
}
