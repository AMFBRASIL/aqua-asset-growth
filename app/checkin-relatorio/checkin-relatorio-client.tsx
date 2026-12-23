"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Loader2, Search } from "lucide-react";
import type { CheckinDetail, CheckinListItem } from "@/lib/checkin-store";

function emailLabel(status: string | null) {
  if (status === "accepted") return "Mailgun aceitou";
  if (status === "failed") return "Falhou";
  return "Sem registro";
}

export default function CheckinRelatorioClient() {
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);
  const [ready, setReady] = useState(false);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [checkins, setCheckins] = useState<CheckinListItem[]>([]);
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [detail, setDetail] = useState<CheckinDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  async function loadList() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkin-relatorio");
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        checkins?: CheckinListItem[];
      };
      if (res.status === 401) {
        setNeedsAuth(true);
        return;
      }
      if (!res.ok) throw new Error(data.error || "Não foi possível carregar o relatório.");
      setNeedsAuth(false);
      setCheckins(data.checkins ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível carregar o relatório.");
    } finally {
      setLoading(false);
      setReady(true);
    }
  }

  useEffect(() => {
    void loadList();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return checkins;
    return checkins.filter(
      (item) =>
        item.nome.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.telefone.toLowerCase().includes(q)
    );
  }, [checkins, query]);

  async function onLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoggingIn(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/checkin-relatorio/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Não foi possível entrar.");
      setPassword("");
      await loadList();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Não foi possível entrar.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function toggleDetail(id: string) {
    if (openId === id) {
      setOpenId(null);
      setDetail(null);
      return;
    }
    setOpenId(id);
    setDetail(null);
    setDetailLoading(true);
    try {
      const res = await fetch(`/api/checkin-relatorio?id=${encodeURIComponent(id)}`);
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        checkin?: CheckinDetail;
      };
      if (!res.ok) throw new Error(data.error || "Não foi possível abrir o check-in.");
      setDetail(data.checkin ?? null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível abrir o check-in.");
    } finally {
      setDetailLoading(false);
    }
  }

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAF8] text-[#123D35]">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  if (needsAuth) {
    return (
      <div className="min-h-screen bg-[#F8FAF8] px-4 py-12">
        <form
          onSubmit={onLogin}
          className="mx-auto max-w-md rounded-3xl border border-[#123D35]/10 bg-white p-7 shadow-[0_16px_40px_-24px_rgba(18,61,53,0.35)]"
        >
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#18B8B0]">
            Área interna
          </p>
          <h1
            className="mb-2 text-2xl font-bold text-[#123D35]"
            style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
          >
            Relatório de check-ins
          </h1>
          <p className="mb-6 text-sm leading-relaxed text-[#263238]/65">
            Acesso do administrador. Informe a senha para ver os check-ins realizados.
          </p>
          <label className="block">
            <span className="mb-1.5 block text-[13px] font-medium text-[#123D35]/80">Senha</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="min-h-[52px] w-full rounded-2xl border border-[#123D35]/15 bg-[#F8FAF8] px-4 text-[16px] text-[#123D35] outline-none ring-[#18B8B0] focus:ring-2"
              autoComplete="current-password"
              required
            />
          </label>
          {authError ? (
            <p className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {authError}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={loggingIn}
            className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center rounded-2xl bg-[#123D35] text-[16px] font-semibold text-white disabled:opacity-60"
          >
            {loggingIn ? "Entrando…" : "Entrar"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAF8] px-4 py-8">
      <div className="mx-auto max-w-3xl">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#18B8B0]">
          Área interna
        </p>
        <h1
          className="mb-1 text-3xl font-bold text-[#123D35]"
          style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
        >
          Relatório de check-ins
        </h1>
        <p className="mb-6 text-sm text-[#263238]/65">
          {checkins.length} {checkins.length === 1 ? "check-in realizado" : "check-ins realizados"}
        </p>

        <label className="relative mb-5 block">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#123D35]/40" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nome, e-mail ou telefone"
            className="w-full rounded-2xl border border-[#123D35]/10 bg-white py-3 pl-10 pr-4 text-[15px] text-[#123D35] outline-none ring-[#18B8B0]/30 placeholder:text-[#263238]/40 focus:ring-2"
          />
        </label>

        {loading ? (
          <p className="py-10 text-center text-sm text-[#263238]/55">Carregando check-ins…</p>
        ) : error ? (
          <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        ) : filtered.length === 0 ? (
          <p className="rounded-2xl border border-[#123D35]/10 bg-white px-4 py-8 text-center text-sm text-[#263238]/55">
            Nenhum check-in encontrado.
          </p>
        ) : (
          <div className="space-y-3">
            {filtered.map((item) => {
              const open = openId === item.id;
              return (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-[1.35rem] border border-[#123D35]/10 bg-white shadow-[0_12px_32px_-18px_rgba(18,61,53,0.28)]"
                >
                  <button
                    type="button"
                    onClick={() => void toggleDetail(item.id)}
                    className="flex w-full items-start justify-between gap-3 px-4 py-4 text-left"
                  >
                    <span className="min-w-0">
                      <span
                        className="block text-[16px] font-semibold text-[#123D35]"
                        style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
                      >
                        {item.nome}
                      </span>
                      <span className="mt-1 block text-[13px] text-[#263238]/65">{item.signedAtLocal}</span>
                      <span className="mt-1 block text-[13px] text-[#263238]/55">
                        {item.email} · {item.telefone}
                      </span>
                      <span className="mt-2 block text-[12px] text-[#123D35]/70">
                        Contratos: {emailLabel(item.emailContratosStatus)} · Hóspede:{" "}
                        {emailLabel(item.emailHospedeStatus)}
                        {item.photoCount ? ` · ${item.photoCount} foto(s)` : ""}
                      </span>
                    </span>
                    <ChevronDown
                      className={`mt-1 h-5 w-5 shrink-0 text-[#123D35]/50 transition-transform ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  {open ? (
                    <div className="border-t border-[#123D35]/08 px-4 py-4">
                      {detailLoading || !detail || detail.id !== item.id ? (
                        <p className="text-sm text-[#263238]/55">Carregando detalhes…</p>
                      ) : (
                        <div className="space-y-4">
                          {item.emailError ? (
                            <p className="rounded-2xl border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700">
                              {item.emailError}
                            </p>
                          ) : null}
                          <div>
                            <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#18B8B0]">
                              Assinatura
                            </p>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={detail.signatureDataUrl}
                              alt={`Assinatura de ${detail.nome}`}
                              className="max-h-40 rounded-xl border border-[#123D35]/10 bg-white"
                            />
                          </div>
                          {detail.photos.length ? (
                            <div>
                              <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#18B8B0]">
                                Fotos
                              </p>
                              <div className="grid grid-cols-3 gap-2">
                                {detail.photos.map((src, i) => (
                                  // eslint-disable-next-line @next/next/no-img-element
                                  <img
                                    key={`${detail.id}-foto-${i}`}
                                    src={src}
                                    alt={`Foto ${i + 1} de ${detail.nome}`}
                                    className="aspect-square rounded-xl object-cover"
                                  />
                                ))}
                              </div>
                            </div>
                          ) : null}
                        </div>
                      )}
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
