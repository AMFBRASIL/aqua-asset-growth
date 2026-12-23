"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Wifi } from "lucide-react";
import { formatCpf, isValidCpf } from "@/lib/cpf";
import { WIFI_NETWORK_NAME } from "@/lib/wifi";

type FormState = {
  cpf: string;
  email: string;
  telefone: string;
};

export default function WifiClient() {
  const [form, setForm] = useState<FormState>({ cpf: "", email: "", telefone: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [connected, setConnected] = useState<{ at: string } | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!isValidCpf(form.cpf)) {
      setError("Informe um CPF válido.");
      return;
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Informe um e-mail válido.");
      return;
    }
    if (!form.telefone.trim() || form.telefone.trim().length < 8) {
      setError("Informe um telefone com DDD.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/wifi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cpf: form.cpf,
          email: form.email.trim(),
          telefone: form.telefone.trim(),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        connectedAtLocal?: string;
      };
      if (!res.ok) {
        throw new Error(data.error || "Não foi possível autenticar.");
      }
      setConnected({ at: data.connectedAtLocal || "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao conectar. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  }

  if (connected) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0b1f1c] px-4 py-10">
        <div className="w-full max-w-md rounded-3xl border border-[#18B8B0]/30 bg-[#123D35] p-8 text-center shadow-2xl">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#18B8B0]/20">
            <CheckCircle2 className="h-12 w-12 text-[#18B8B0]" strokeWidth={1.75} />
          </div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D7B77A]">
            Status
          </p>
          <h1
            className="mb-3 text-3xl font-bold text-white"
            style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
          >
            Conectado
          </h1>
          <p className="mb-2 text-[15px] text-white/80">
            Rede <span className="font-semibold text-[#18B8B0]">{WIFI_NETWORK_NAME}</span>
          </p>
          <p className="text-sm text-white/55">Acesso liberado · sem senha</p>
          {connected.at ? (
            <p className="mt-5 text-[12px] text-white/40">{connected.at}</p>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAF8]">
      <header className="bg-gradient-to-b from-[#123D35] to-[#0f322c] px-5 pb-10 pt-12 text-white">
        <div className="mx-auto max-w-md">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#18B8B0]/25 text-[#18B8B0]">
            <Wifi className="h-7 w-7" strokeWidth={1.75} />
          </div>
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D7B77A]">
            Ibiunature Aqua
          </p>
          <h1
            className="mb-2 text-[1.75rem] font-bold leading-tight"
            style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
          >
            Autenticação Wi-Fi
          </h1>
          <p className="text-[15px] leading-relaxed text-white/80">
            Informe seus dados para liberar o acesso à rede{" "}
            <span className="font-semibold text-white">{WIFI_NETWORK_NAME}</span>.
          </p>
        </div>
      </header>

      <form onSubmit={onSubmit} className="mx-auto max-w-md space-y-5 px-4 pb-10 pt-6">
        <section className="rounded-3xl border border-[#123D35]/08 bg-white p-5 shadow-[0_10px_28px_-20px_rgba(18,61,53,0.3)]">
          <div className="space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-medium text-[#123D35]/80">CPF</span>
              <input
                type="text"
                inputMode="numeric"
                autoComplete="off"
                required
                value={form.cpf}
                onChange={(e) => setForm((f) => ({ ...f, cpf: formatCpf(e.target.value) }))}
                placeholder="000.000.000-00"
                className="min-h-[56px] w-full rounded-2xl border border-[#123D35]/15 bg-[#F8FAF8] px-4 text-[17px] text-[#123D35] outline-none ring-[#18B8B0] placeholder:text-[#123D35]/35 focus:border-[#18B8B0] focus:ring-2"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-medium text-[#123D35]/80">E-mail</span>
              <input
                type="email"
                autoComplete="email"
                inputMode="email"
                required
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder="seu@email.com"
                className="min-h-[56px] w-full rounded-2xl border border-[#123D35]/15 bg-[#F8FAF8] px-4 text-[17px] text-[#123D35] outline-none ring-[#18B8B0] placeholder:text-[#123D35]/35 focus:border-[#18B8B0] focus:ring-2"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-medium text-[#123D35]/80">Telefone / WhatsApp</span>
              <input
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                required
                value={form.telefone}
                onChange={(e) => setForm((f) => ({ ...f, telefone: e.target.value }))}
                placeholder="(11) 90000-0000"
                className="min-h-[56px] w-full rounded-2xl border border-[#123D35]/15 bg-[#F8FAF8] px-4 text-[17px] text-[#123D35] outline-none ring-[#18B8B0] placeholder:text-[#123D35]/35 focus:border-[#18B8B0] focus:ring-2"
              />
            </label>
          </div>
        </section>

        {error ? (
          <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-[#18B8B0] px-5 text-[17px] font-bold text-white shadow-lg shadow-[#18B8B0]/25 disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Conectando…
            </>
          ) : (
            "Conectar"
          )}
        </button>

        <p className="px-1 text-center text-[12px] leading-relaxed text-[#263238]/45">
          Rede {WIFI_NETWORK_NAME} · acesso livre sem senha após autenticação
        </p>
      </form>
    </div>
  );
}
