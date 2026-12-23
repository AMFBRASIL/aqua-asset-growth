"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronRight, Loader2, Search, X } from "lucide-react";
import type { CheckinDetail, CheckinListItem } from "@/lib/checkin-types";

function emailLabel(status: string | null) {
  if (status === "accepted") return "Mailgun aceitou";
  if (status === "failed") return "Falhou";
  return "Sem registro";
}

function emailTone(status: string | null) {
  if (status === "accepted") return "bg-[#e8f8f2] text-[#0f7a56]";
  if (status === "failed") return "bg-red-50 text-red-700";
  return "bg-[#F8FAF8] text-[#123D35]/70";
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
  const [detailError, setDetailError] = useState<string | null>(null);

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
        item.telefone.toLowerCase().includes(q) ||
        (item.companions || []).some((nome) => nome.toLowerCase().includes(q))
    );
  }, [checkins, query]);

  const selected = checkins.find((item) => item.id === openId) ?? null;

  function closeDetail() {
    setOpenId(null);
    setDetail(null);
    setDetailError(null);
    setDetailLoading(false);
  }

  async function openDetail(id: string) {
    setOpenId(id);
    setDetail(null);
    setDetailError(null);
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
      setDetailError(err instanceof Error ? err.message : "Não foi possível abrir o check-in.");
    } finally {
      setDetailLoading(false);
    }
  }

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

  useEffect(() => {
    if (!openId) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeDetail();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [openId]);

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
    <div className="min-h-screen bg-[#F4F7F5]">
      <header className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/assets/localizacao-piscina.png)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#123D35]/45 via-[#123D35]/72 to-[#123D35]" />
        <div className="relative z-10 mx-auto max-w-5xl px-5 pb-8 pt-8">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9BE7E2]">
            Área interna
          </p>
          <h1
            className="text-3xl font-bold text-white"
            style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
          >
            Relatório de check-ins
          </h1>
          <p className="mt-2 text-sm text-white/80">
            {checkins.length} {checkins.length === 1 ? "check-in realizado" : "check-ins realizados"}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-6">
        <label className="relative mb-5 block">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#123D35]/40" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nome, e-mail, telefone ou acompanhante"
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
          <div className="overflow-hidden rounded-[1.5rem] border border-[#123D35]/10 bg-white shadow-[0_16px_40px_-24px_rgba(18,61,53,0.35)]">
            {filtered.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => void openDetail(item.id)}
                className={`flex w-full items-start justify-between gap-3 px-4 py-4 text-left transition hover:bg-[#F4FBF9] ${
                  index > 0 ? "border-t border-[#123D35]/08" : ""
                } ${openId === item.id ? "bg-[#F4FBF9]" : ""}`}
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
                  <span className="mt-2 flex flex-wrap gap-2">
                    <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${emailTone(item.emailContratosStatus)}`}>
                      Contratos: {emailLabel(item.emailContratosStatus)}
                    </span>
                    <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${emailTone(item.emailHospedeStatus)}`}>
                      Hóspede: {emailLabel(item.emailHospedeStatus)}
                    </span>
                    {(item.companions || []).length ? (
                      <span className="rounded-full bg-[#eef8f7] px-2.5 py-1 text-[11px] font-medium text-[#0f7a76]">
                        {item.companions.length} acompanhante(s)
                      </span>
                    ) : null}
                    {item.photoCount ? (
                      <span className="rounded-full bg-[#F8FAF8] px-2.5 py-1 text-[11px] font-medium text-[#123D35]/70">
                        {item.photoCount} foto(s)
                      </span>
                    ) : null}
                  </span>
                </span>
                <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-[#123D35]/40" />
              </button>
            ))}
          </div>
        )}
      </div>

      {openId ? (
        <div className="fixed inset-0 z-50 flex justify-end">
          <button
            type="button"
            className="absolute inset-0 bg-[#123D35]/45 backdrop-blur-[2px]"
            aria-label="Fechar detalhes"
            onClick={closeDetail}
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkin-detalhe-titulo"
            className="relative z-10 flex h-full w-full flex-col bg-[#F7FAF8] shadow-[-28px_0_80px_-24px_rgba(18,61,53,0.55)] sm:max-w-[min(920px,94vw)]"
          >
            <div className="relative h-56 shrink-0 overflow-hidden sm:h-64">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url(/assets/resort-pool.jpg)" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#123D35] via-[#123D35]/50 to-[#123D35]/15" />
              <button
                type="button"
                onClick={closeDetail}
                className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/15 text-white backdrop-blur-sm"
                aria-label="Fechar"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute inset-x-0 bottom-0 px-6 pb-5 sm:px-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9BE7E2]">
                  Check-in digital
                </p>
                <h2
                  id="checkin-detalhe-titulo"
                  className="mt-1 text-[28px] font-bold leading-tight text-white sm:text-[32px]"
                  style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
                >
                  {detail?.nome || selected?.nome || "Detalhes"}
                </h2>
                <p className="mt-2 text-[14px] text-white/80">
                  {detail?.signedAtLocal || selected?.signedAtLocal || "Carregando registro completo"}
                </p>
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-8">
              {detailLoading ? (
                <div className="flex items-center gap-2 text-sm text-[#263238]/55">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Carregando dados completos…
                </div>
              ) : detailError ? (
                <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {detailError}
                </p>
              ) : detail ? (
                <div className="grid gap-5 md:grid-cols-[1.05fr_0.95fr]">
                  <div className="space-y-5">
                    <section className="rounded-[1.4rem] border border-[#123D35]/08 bg-white p-5 shadow-[0_12px_28px_-22px_rgba(18,61,53,0.35)]">
                      <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#18B8B0]">
                        Dados do hóspede
                      </p>
                      <dl className="grid gap-4">
                        <div>
                          <dt className="text-[12px] text-[#263238]/55">Nome</dt>
                          <dd className="mt-1 text-[16px] font-semibold text-[#123D35]">{detail.nome}</dd>
                        </div>
                        <div>
                          <dt className="text-[12px] text-[#263238]/55">E-mail</dt>
                          <dd className="mt-1 break-all text-[15px] font-medium text-[#123D35]">{detail.email}</dd>
                        </div>
                        <div>
                          <dt className="text-[12px] text-[#263238]/55">Telefone</dt>
                          <dd className="mt-1 text-[15px] font-medium text-[#123D35]">{detail.telefone}</dd>
                        </div>
                        <div>
                          <dt className="text-[12px] text-[#263238]/55">Assinado em</dt>
                          <dd className="mt-1 text-[15px] font-medium text-[#123D35]">{detail.signedAtLocal}</dd>
                        </div>
                        <div>
                          <dt className="text-[12px] text-[#263238]/55">Versão do termo</dt>
                          <dd className="mt-1 text-[15px] font-medium text-[#123D35]">{detail.contractVersion}</dd>
                        </div>
                        <div>
                          <dt className="text-[12px] text-[#263238]/55">Registro</dt>
                          <dd className="mt-1 break-all text-[13px] font-medium text-[#123D35]">{detail.id}</dd>
                        </div>
                      </dl>
                    </section>

                    <section className="rounded-[1.4rem] border border-[#123D35]/08 bg-white p-5 shadow-[0_12px_28px_-22px_rgba(18,61,53,0.35)]">
                      <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#18B8B0]">
                        Acompanhantes
                      </p>
                      {(detail.companions || []).length ? (
                        <ul className="grid gap-2 sm:grid-cols-2">
                          {detail.companions.map((nome, i) => (
                            <li
                              key={`${detail.id}-acompanhante-${i}`}
                              className="rounded-2xl bg-[#F4F7F5] px-4 py-3 text-[15px] font-medium text-[#123D35]"
                            >
                              {nome}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[14px] text-[#263238]/55">Nenhum acompanhante informado.</p>
                      )}
                    </section>

                    <section className="rounded-[1.4rem] border border-[#123D35]/08 bg-white p-5 shadow-[0_12px_28px_-22px_rgba(18,61,53,0.35)]">
                      <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#18B8B0]">
                        Envio dos e-mails
                      </p>
                      <div className="space-y-2">
                        <p className={`rounded-2xl px-4 py-3 text-[14px] font-medium ${emailTone(detail.emailContratosStatus)}`}>
                          Contratos{detail.emailContratosTo ? ` · ${detail.emailContratosTo}` : ""}:{" "}
                          {emailLabel(detail.emailContratosStatus)}
                        </p>
                        <p className={`rounded-2xl px-4 py-3 text-[14px] font-medium ${emailTone(detail.emailHospedeStatus)}`}>
                          Hóspede · {detail.email}: {emailLabel(detail.emailHospedeStatus)}
                        </p>
                        {detail.emailError ? (
                          <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700">
                            {detail.emailError}
                          </p>
                        ) : null}
                      </div>
                    </section>
                  </div>

                  <div className="space-y-5">
                    <section className="rounded-[1.4rem] border border-[#123D35]/08 bg-white p-5 shadow-[0_12px_28px_-22px_rgba(18,61,53,0.35)]">
                      <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#18B8B0]">
                        Assinatura
                      </p>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={detail.signatureDataUrl}
                        alt={`Assinatura de ${detail.nome}`}
                        className="min-h-[180px] w-full rounded-2xl border border-[#123D35]/10 bg-white object-contain p-3"
                      />
                    </section>

                    <section className="rounded-[1.4rem] border border-[#123D35]/08 bg-white p-5 shadow-[0_12px_28px_-22px_rgba(18,61,53,0.35)]">
                      <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#18B8B0]">
                        Fotos
                      </p>
                      {detail.photos.length ? (
                        <div className="grid grid-cols-2 gap-3">
                          {detail.photos.map((src, i) => (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              key={`${detail.id}-foto-${i}`}
                              src={src}
                              alt={`Foto ${i + 1} de ${detail.nome}`}
                              className="aspect-square rounded-2xl object-cover"
                            />
                          ))}
                        </div>
                      ) : (
                        <p className="text-[14px] text-[#263238]/55">Nenhuma foto enviada neste check-in.</p>
                      )}
                    </section>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-[#263238]/55">Não foi possível carregar este check-in.</p>
              )}
            </div>

            <div className="shrink-0 border-t border-[#123D35]/08 bg-white px-5 py-4 sm:px-8">
              <button
                type="button"
                onClick={closeDetail}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-[#123D35] text-[15px] font-semibold text-white"
              >
                Fechar detalhes
              </button>
            </div>
          </aside>
        </div>
      ) : null}
    </div>
  );
}
