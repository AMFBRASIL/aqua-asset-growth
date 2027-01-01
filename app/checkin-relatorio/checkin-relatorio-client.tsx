"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronRight, FileDown, Loader2, LogIn, LogOut, Search, X } from "lucide-react";
import type {
  CheckinDetail,
  CheckinListItem,
  CheckoutDetail,
  CheckoutListItem,
} from "@/lib/checkin-types";

type Kind = "checkin" | "checkout";
type Filter = "todos" | Kind;

type ReportItem =
  | ({ kind: "checkin"; at: string; atLocal: string } & CheckinListItem)
  | ({ kind: "checkout"; at: string; atLocal: string } & CheckoutListItem);

type ReportDetail =
  | ({ kind: "checkin" } & CheckinDetail)
  | ({ kind: "checkout" } & CheckoutDetail);

const cardClass =
  "rounded-[1.4rem] border border-[#123D35]/08 bg-white p-5 shadow-[0_12px_28px_-22px_rgba(18,61,53,0.35)]";
const sectionTitleClass =
  "mb-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#18B8B0]";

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

function kindBadge(kind: Kind) {
  return kind === "checkin"
    ? { label: "Check-in", className: "bg-[#e6f6f5] text-[#0f7a76]", Icon: LogIn }
    : { label: "Check-out", className: "bg-[#fff3e2] text-[#9a5b00]", Icon: LogOut };
}

function Field({ label, value, small }: { label: string; value: string; small?: boolean }) {
  return (
    <div>
      <dt className="text-[12px] text-[#263238]/55">{label}</dt>
      <dd
        className={`mt-1 break-words font-medium text-[#123D35] ${
          small ? "break-all text-[13px]" : "text-[15px]"
        }`}
      >
        {value}
      </dd>
    </div>
  );
}

function YesNo({ value, good }: { value: boolean; good: boolean }) {
  const positive = value === good;
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-[13px] font-semibold ${
        positive ? "bg-[#e8f8f2] text-[#0f7a56]" : "bg-red-50 text-red-700"
      }`}
    >
      {value ? "Sim" : "Não"}
    </span>
  );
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
  const [checkouts, setCheckouts] = useState<CheckoutListItem[]>([]);
  const [filter, setFilter] = useState<Filter>("todos");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<{ kind: Kind; id: string } | null>(null);
  const [detail, setDetail] = useState<ReportDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  async function downloadPdf(id: string) {
    setPdfLoading(true);
    setPdfError(null);
    try {
      const res = await fetch(`/api/checkin-relatorio/pdf?id=${encodeURIComponent(id)}`);
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || "Não foi possível gerar o PDF.");
      }
      const blob = await res.blob();
      const disposition = res.headers.get("Content-Disposition") || "";
      const filename = /filename="([^"]+)"/.exec(disposition)?.[1] || `checkin-${id}.pdf`;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
    } catch (err) {
      setPdfError(err instanceof Error ? err.message : "Não foi possível gerar o PDF.");
    } finally {
      setPdfLoading(false);
    }
  }

  async function loadList() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkin-relatorio");
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        checkins?: CheckinListItem[];
        checkouts?: CheckoutListItem[];
      };
      if (res.status === 401) {
        setNeedsAuth(true);
        return;
      }
      if (!res.ok) throw new Error(data.error || "Não foi possível carregar o relatório.");
      setNeedsAuth(false);
      setCheckins(data.checkins ?? []);
      setCheckouts(data.checkouts ?? []);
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

  const items = useMemo<ReportItem[]>(() => {
    const all: ReportItem[] = [
      ...checkins.map((c) => ({
        ...c,
        kind: "checkin" as const,
        at: c.signedAt,
        atLocal: c.signedAtLocal,
      })),
      ...checkouts.map((c) => ({
        ...c,
        kind: "checkout" as const,
        at: c.submittedAt,
        atLocal: c.submittedAtLocal,
      })),
    ];
    return all.sort((a, b) => b.at.localeCompare(a.at));
  }, [checkins, checkouts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (filter !== "todos" && item.kind !== filter) return false;
      if (!q) return true;
      return (
        item.nome.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.telefone.toLowerCase().includes(q) ||
        (item.kind === "checkin" &&
          (item.companions || []).some((nome) => nome.toLowerCase().includes(q)))
      );
    });
  }, [items, filter, query]);

  const selected = open
    ? items.find((item) => item.kind === open.kind && item.id === open.id) ?? null
    : null;

  function closeDetail() {
    setOpen(null);
    setDetail(null);
    setDetailError(null);
    setDetailLoading(false);
    setPdfError(null);
  }

  async function openDetail(kind: Kind, id: string) {
    setOpen({ kind, id });
    setDetail(null);
    setDetailError(null);
    setPdfError(null);
    setDetailLoading(true);
    const noun = kind === "checkin" ? "check-in" : "check-out";
    try {
      const res = await fetch(
        `/api/checkin-relatorio?tipo=${kind}&id=${encodeURIComponent(id)}`
      );
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        checkin?: CheckinDetail;
        checkout?: CheckoutDetail;
      };
      if (!res.ok) throw new Error(data.error || `Não foi possível abrir o ${noun}.`);
      if (kind === "checkin" && data.checkin) setDetail({ kind, ...data.checkin });
      else if (kind === "checkout" && data.checkout) setDetail({ kind, ...data.checkout });
      else setDetail(null);
    } catch (err) {
      setDetailError(err instanceof Error ? err.message : `Não foi possível abrir o ${noun}.`);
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
    if (!open) return;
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
  }, [open]);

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
            Relatório de check-in e check-out
          </h1>
          <p className="mb-6 text-sm leading-relaxed text-[#263238]/65">
            Acesso do administrador. Informe a senha para ver os check-ins e check-outs realizados.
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

  const filters: { id: Filter; label: string; count: number }[] = [
    { id: "todos", label: "Todos", count: items.length },
    { id: "checkin", label: "Check-ins", count: checkins.length },
    { id: "checkout", label: "Check-outs", count: checkouts.length },
  ];

  const openBadge = open ? kindBadge(open.kind) : null;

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
            Check-in e check-out
          </h1>
          <p className="mt-2 text-sm text-white/80">
            {checkins.length} {checkins.length === 1 ? "check-in" : "check-ins"} ·{" "}
            {checkouts.length} {checkouts.length === 1 ? "check-out" : "check-outs"}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-6">
        <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="Tipo de registro">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 text-[14px] font-semibold transition ${
                filter === f.id
                  ? "bg-[#123D35] text-white"
                  : "border border-[#123D35]/12 bg-white text-[#123D35]/75 hover:bg-[#F4FBF9]"
              }`}
            >
              {f.label}
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] ${
                  filter === f.id ? "bg-white/20 text-white" : "bg-[#F4F7F5] text-[#123D35]/70"
                }`}
              >
                {f.count}
              </span>
            </button>
          ))}
        </div>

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
          <p className="py-10 text-center text-sm text-[#263238]/55">Carregando registros…</p>
        ) : error ? (
          <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        ) : filtered.length === 0 ? (
          <p className="rounded-2xl border border-[#123D35]/10 bg-white px-4 py-8 text-center text-sm text-[#263238]/55">
            {filter === "checkout"
              ? "Nenhum check-out encontrado."
              : filter === "checkin"
                ? "Nenhum check-in encontrado."
                : "Nenhum registro encontrado."}
          </p>
        ) : (
          <div className="overflow-hidden rounded-[1.5rem] border border-[#123D35]/10 bg-white shadow-[0_16px_40px_-24px_rgba(18,61,53,0.35)]">
            {filtered.map((item, index) => {
              const badge = kindBadge(item.kind);
              const isOpen = open?.kind === item.kind && open.id === item.id;
              return (
                <button
                  key={`${item.kind}-${item.id}`}
                  type="button"
                  onClick={() => void openDetail(item.kind, item.id)}
                  className={`flex w-full items-start justify-between gap-3 px-4 py-4 text-left transition hover:bg-[#F4FBF9] ${
                    index > 0 ? "border-t border-[#123D35]/08" : ""
                  } ${isOpen ? "bg-[#F4FBF9]" : ""}`}
                >
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${badge.className}`}
                      >
                        <badge.Icon className="h-3.5 w-3.5" />
                        {badge.label}
                      </span>
                      <span
                        className="text-[16px] font-semibold text-[#123D35]"
                        style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
                      >
                        {item.nome}
                      </span>
                    </span>
                    <span className="mt-1 block text-[13px] text-[#263238]/65">{item.atLocal}</span>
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
                      {item.kind === "checkin" && (item.companions || []).length ? (
                        <span className="rounded-full bg-[#eef8f7] px-2.5 py-1 text-[11px] font-medium text-[#0f7a76]">
                          {item.companions.length} acompanhante(s)
                        </span>
                      ) : null}
                      {item.kind === "checkout" ? (
                        item.teveProblema ? (
                          <span className="rounded-full bg-red-50 px-2.5 py-1 text-[11px] font-medium text-red-700">
                            Relatou problema
                          </span>
                        ) : (
                          <span className="rounded-full bg-[#e8f8f2] px-2.5 py-1 text-[11px] font-medium text-[#0f7a56]">
                            {item.tudoBem ? "Estadia ok" : "Sem problema relatado"}
                          </span>
                        )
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
              );
            })}
          </div>
        )}
      </div>

      {open && openBadge ? (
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
            aria-labelledby="registro-detalhe-titulo"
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
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9BE7E2]">
                  <openBadge.Icon className="h-3.5 w-3.5" />
                  {openBadge.label} digital
                </p>
                <h2
                  id="registro-detalhe-titulo"
                  className="mt-1 text-[28px] font-bold leading-tight text-white sm:text-[32px]"
                  style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
                >
                  {detail?.nome || selected?.nome || "Detalhes"}
                </h2>
                <p className="mt-2 text-[14px] text-white/80">
                  {selected?.atLocal || "Carregando registro completo"}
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
                    <section className={cardClass}>
                      <p className={sectionTitleClass}>Dados do hóspede</p>
                      <dl className="grid gap-4">
                        <div>
                          <dt className="text-[12px] text-[#263238]/55">Nome</dt>
                          <dd className="mt-1 text-[16px] font-semibold text-[#123D35]">{detail.nome}</dd>
                        </div>
                        <Field label="E-mail" value={detail.email} />
                        <Field label="Telefone" value={detail.telefone} />
                        {detail.kind === "checkin" ? (
                          <>
                            <Field label="Assinado em" value={detail.signedAtLocal} />
                            <Field label="Versão do termo" value={detail.contractVersion} />
                          </>
                        ) : (
                          <Field label="Check-out registrado em" value={detail.submittedAtLocal} />
                        )}
                        <Field label="Registro" value={detail.id} small />
                      </dl>
                    </section>

                    {detail.kind === "checkin" ? (
                      <section className={cardClass}>
                        <p className={sectionTitleClass}>Acompanhantes</p>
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
                    ) : (
                      <section className={cardClass}>
                        <p className={sectionTitleClass}>Avaliação da estadia</p>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-[15px] font-medium text-[#123D35]">Tudo correu bem?</span>
                            <YesNo value={detail.tudoBem} good={true} />
                          </div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-[15px] font-medium text-[#123D35]">Houve algum problema?</span>
                            <YesNo value={detail.teveProblema} good={false} />
                          </div>
                          {detail.teveProblema ? (
                            <div className="rounded-2xl border border-red-100 bg-red-50/60 px-4 py-3">
                              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-red-700/80">
                                Detalhe do problema
                              </p>
                              <p className="mt-1 whitespace-pre-wrap text-[15px] text-[#263238]">
                                {detail.problemaDetalhe || "(não informado)"}
                              </p>
                            </div>
                          ) : null}
                          <div className="rounded-2xl bg-[#F4F7F5] px-4 py-3">
                            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#123D35]/60">
                              Sugestões
                            </p>
                            <p className="mt-1 whitespace-pre-wrap text-[15px] text-[#263238]">
                              {detail.sugestoes || "Nenhuma sugestão."}
                            </p>
                          </div>
                        </div>
                      </section>
                    )}

                    <section className={cardClass}>
                      <p className={sectionTitleClass}>Envio dos e-mails</p>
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
                    <section className={cardClass}>
                      <p className={sectionTitleClass}>Assinatura</p>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={detail.signatureDataUrl}
                        alt={`Assinatura de ${detail.nome}`}
                        className="min-h-[180px] w-full rounded-2xl border border-[#123D35]/10 bg-white object-contain p-3"
                      />
                    </section>

                    <section className={cardClass}>
                      <p className={sectionTitleClass}>Fotos</p>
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
                        <p className="text-[14px] text-[#263238]/55">
                          Nenhuma foto enviada neste {detail.kind === "checkin" ? "check-in" : "check-out"}.
                        </p>
                      )}
                    </section>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-[#263238]/55">Não foi possível carregar este registro.</p>
              )}
            </div>

            <div className="shrink-0 border-t border-[#123D35]/08 bg-white px-5 py-4 sm:px-8">
              {pdfError ? (
                <p className="mb-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-2.5 text-[13px] text-red-700">
                  {pdfError}
                </p>
              ) : null}
              <div className={`grid gap-3 ${open.kind === "checkin" ? "sm:grid-cols-[1fr_1.4fr]" : ""}`}>
                <button
                  type="button"
                  onClick={closeDetail}
                  className={`inline-flex min-h-[48px] w-full items-center justify-center rounded-2xl text-[15px] font-semibold ${
                    open.kind === "checkin"
                      ? "border border-[#123D35]/15 bg-white text-[#123D35]"
                      : "bg-[#123D35] text-white"
                  }`}
                >
                  Fechar detalhes
                </button>
                {open.kind === "checkin" ? (
                  <button
                    type="button"
                    onClick={() => void downloadPdf(open.id)}
                    disabled={pdfLoading || !detail || detail.kind !== "checkin"}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#123D35] text-[15px] font-semibold text-white disabled:opacity-60"
                  >
                    {pdfLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <FileDown className="h-5 w-5" />
                    )}
                    {pdfLoading ? "Gerando PDF…" : "Baixar check-in em PDF"}
                  </button>
                ) : null}
              </div>
            </div>
          </aside>
        </div>
      ) : null}
    </div>
  );
}
