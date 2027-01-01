"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  Eraser,
  Info,
  Loader2,
  Minus,
  Plus,
  X,
} from "lucide-react";
import {
  checkinClauses,
  checkinHighlights,
  checkinNotices,
  CHECKIN_CONTRACT_VERSION,
  CHECKIN_DECLARATION,
  CHECKIN_POOL_CHILDREN_ALERT,
} from "@/lib/checkin-contrato";
import { filesToDataUrls, MAX_PHOTOS } from "@/lib/photo-upload";

type FormState = {
  nome: string;
  email: string;
  telefone: string;
  aceite: boolean;
};

export default function CheckinClient() {
  const [form, setForm] = useState<FormState>({
    nome: "",
    email: "",
    telefone: "",
    aceite: false,
  });
  const [showFullContract, setShowFullContract] = useState(false);
  const [photos, setPhotos] = useState<string[]>([]);
  const [acompanhantes, setAcompanhantes] = useState<string[]>([]);
  const [hasStroke, setHasStroke] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [logOpen, setLogOpen] = useState(false);
  const [logLines, setLogLines] = useState<string[]>([]);
  const [logFailed, setLogFailed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<{ signedAtLocal: string; emailsSent: boolean } | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const logEndRef = useRef<HTMLDivElement | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  function pushLog(line: string) {
    const ts = new Date().toLocaleTimeString("pt-BR", { hour12: false });
    setLogLines((prev) => [...prev, `[${ts}] ${line}`]);
  }

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logLines]);

  function sleep(ms: number) {
    return new Promise((r) => setTimeout(r, ms));
  }

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = parent.clientWidth;
    const h = Math.max(180, Math.round(w * 0.42));
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#123D35";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    setHasStroke(false);
  }, []);

  useEffect(() => {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, [resizeCanvas]);

  function getPoint(e: ReactPointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function onPointerDown(e: ReactPointerEvent<HTMLCanvasElement>) {
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    drawing.current = true;
    last.current = getPoint(e);
  }

  function onPointerMove(e: ReactPointerEvent<HTMLCanvasElement>) {
    if (!drawing.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !last.current) return;
    const p = getPoint(e);
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last.current = p;
    setHasStroke(true);
  }

  function onPointerUp(e: ReactPointerEvent<HTMLCanvasElement>) {
    drawing.current = false;
    last.current = null;
    try {
      canvasRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  }

  function clearSignature() {
    resizeCanvas();
  }

  async function onPhotosSelected(files: FileList | null) {
    if (!files?.length) return;
    const remaining = MAX_PHOTOS - photos.length;
    if (remaining <= 0) return;
    const next = await filesToDataUrls(Array.from(files).slice(0, remaining));
    setPhotos((prev) => [...prev, ...next].slice(0, MAX_PHOTOS));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLogFailed(false);

    const nome = form.nome.trim();
    const email = form.email.trim();
    const telefone = form.telefone.trim();

    if (!nome || nome.length < 3) {
      setError("Informe o nome completo.");
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Informe um e-mail válido.");
      return;
    }
    if (!telefone || telefone.length < 8) {
      setError("Informe um telefone com DDD.");
      return;
    }
    const companions = acompanhantes.map((n) => n.trim());
    if (companions.some((n) => n.length < 2)) {
      setError("Informe o nome de cada acompanhante.");
      return;
    }
    if (!form.aceite) {
      setError("Marque que leu e aceita as cláusulas.");
      return;
    }
    if (!hasStroke || !canvasRef.current) {
      setError("Desenhe sua assinatura no campo abaixo.");
      return;
    }

    setSubmitting(true);
    setLogOpen(true);
    setLogLines([]);

    try {
      pushLog("Processando...");
      await sleep(350);
      pushLog(`Validando dados de ${nome}...`);
      if (companions.length) {
        pushLog(`Acompanhantes: ${companions.join(", ")}`);
      }
      await sleep(280);

      pushLog("Capturando assinatura (imagem PNG)...");
      const signatureDataUrl = canvasRef.current.toDataURL("image/png");
      await sleep(320);

      pushLog("Assinando termo digital...");
      await sleep(400);
      pushLog("Montando contrato com data e horário...");
      await sleep(280);

      pushLog("Salvando check-in...");
      pushLog("Enviando para contratos@ibiunature.com.br...");
      pushLog(`Enviando cópia para ${email}...`);
      pushLog("Anexando assinatura como imagem (Mailgun)...");
      if (photos.length) {
        pushLog(`Anexando ${photos.length} foto(s)/comprovante(s)...`);
      }

      const res = await fetch("/api/checkin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome,
          email,
          telefone,
          aceite: true,
          signatureDataUrl,
          photoDataUrls: photos,
          acompanhantes: companions,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        signedAtLocal?: string;
        emailsSent?: boolean;
      };
      if (!res.ok) {
        throw new Error(data.error || "Não foi possível concluir o check-in.");
      }

      if (data.emailsSent === false) {
        pushLog("Check-in salvo. O e-mail não foi confirmado pelo Mailgun.");
      } else {
        pushLog("E-mails enviados com sucesso.");
      }
      pushLog(`Registro: ${data.signedAtLocal || "ok"}`);
      pushLog("CHECK-IN CONCLUÍDO.");
      await sleep(700);
      setDone({ signedAtLocal: data.signedAtLocal || "", emailsSent: data.emailsSent !== false });
      setLogOpen(false);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Erro ao enviar. Tente novamente.";
      pushLog(`ERRO: ${msg}`);
      setLogFailed(true);
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="checkin-page min-h-screen bg-[#F8FAF8] px-4 py-10">
        <div className="mx-auto max-w-md rounded-3xl border border-[#123D35]/10 bg-white p-7 text-center shadow-[0_16px_40px_-24px_rgba(18,61,53,0.35)]">
          <CheckCircle2 className="mx-auto mb-4 h-14 w-14 text-[#18B8B0]" strokeWidth={1.5} />
          <h1
            className="mb-2 text-2xl font-bold text-[#123D35]"
            style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
          >
            Check-in concluído
          </h1>
          <p className="mb-4 text-[15px] leading-relaxed text-[#263238]/75">
            Seu termo foi assinado com sucesso.
            {done.signedAtLocal ? (
              <>
                {" "}
                Registro: <strong className="text-[#123D35]">{done.signedAtLocal}</strong>.
              </>
            ) : null}
          </p>
          <p className="mb-6 text-sm leading-relaxed text-[#263238]/60">
            {done.emailsSent ? (
              <>
                Enviamos uma cópia para o seu e-mail e outra para{" "}
                <span className="font-medium text-[#123D35]">contratos@ibiunature.com.br</span>.
              </>
            ) : (
              <>
                O check-in ficou registrado. A cópia por e-mail não foi confirmada agora; a
                recepção consegue consultar o registro interno.
              </>
            )}
          </p>
          <Link
            href="/servicos"
            className="inline-flex min-h-[52px] w-full items-center justify-center rounded-2xl bg-[#123D35] px-5 text-[16px] font-semibold text-white"
          >
            Ir para Serviços
          </Link>

        </div>
      </div>
    );
  }

  return (
    <div className="checkin-page min-h-screen bg-[#F8FAF8] pb-28">
      {logOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-label="Log do check-in"
        >
          <div className="flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-[#1f2a28] bg-[#0b0f0e] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#1f2a28] px-4 py-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#18B8B0]">
                  checkin · processo
                </p>
                <p className="font-mono text-sm text-[#c8d6d2]">
                  {logFailed ? "falha" : submitting ? "em execução..." : "finalizado"}
                </p>
              </div>
              {logFailed ? (
                <button
                  type="button"
                  onClick={() => setLogOpen(false)}
                  className="rounded-lg border border-[#333] px-3 py-1.5 font-mono text-xs text-[#c8d6d2]"
                >
                  Fechar
                </button>
              ) : (
                <Loader2 className="h-4 w-4 animate-spin text-[#18B8B0]" />
              )}
            </div>
            <div className="min-h-[220px] flex-1 overflow-y-auto px-4 py-4 font-mono text-[13px] leading-relaxed">
              {logLines.map((line, i) => (
                <p
                  key={`${i}-${line.slice(0, 24)}`}
                  className={
                    line.includes("ERRO")
                      ? "text-[#ff6b6b]"
                      : line.includes("CONCLUÍDO") || line.includes("sucesso")
                        ? "text-[#5ddea8]"
                        : "text-[#9ae6d0]"
                  }
                >
                  <span className="text-[#4a6b63] select-none">&gt; </span>
                  {line}
                </p>
              ))}
              {submitting && !logFailed ? (
                <p className="mt-1 animate-pulse text-[#4a6b63]">_</p>
              ) : null}
              <div ref={logEndRef} />
            </div>
          </div>
        </div>
      ) : null}

      <header className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/assets/localizacao-piscina.png)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#123D35]/40 via-[#123D35]/70 to-[#123D35]" />
        <div className="relative z-10 mx-auto max-w-lg px-5 pb-8 pt-6">
          <Link
            href="/servicos/entrada-saida"
            aria-label="Voltar"
            className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-sm"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D7B77A]">
            IBIUNATURE AQUA · v{CHECKIN_CONTRACT_VERSION}
          </p>
          <h1
            className="mb-2 text-[1.85rem] font-bold leading-tight text-white"
            style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
          >
            Check-in digital
          </h1>
          <p className="max-w-sm text-[15px] leading-relaxed text-white/85">
            Sem papel: preencha, confira as regras principais e assine na entrada.
          </p>
        </div>
      </header>

      <form onSubmit={onSubmit} className="mx-auto max-w-lg space-y-5 px-4 pt-5">
        <section className="rounded-3xl border border-[#123D35]/08 bg-white p-5 shadow-[0_10px_28px_-20px_rgba(18,61,53,0.3)]">
          <h2
            className="mb-4 text-lg font-semibold text-[#123D35]"
            style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
          >
            Seus dados
          </h2>
          <div className="space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-medium text-[#123D35]/80">Nome completo</span>
              <input
                type="text"
                autoComplete="name"
                required
                value={form.nome}
                onChange={(e) => setForm((f) => ({ ...f, nome: e.target.value }))}
                placeholder="Como está na reserva"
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
                placeholder="para receber a cópia assinada"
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

        <section className="rounded-3xl border border-[#123D35]/08 bg-white p-5 shadow-[0_10px_28px_-20px_rgba(18,61,53,0.3)]">
          <h2
            className="text-lg font-semibold text-[#123D35]"
            style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
          >
            Acompanhantes
          </h2>
          <p className="mt-1 mb-3 text-[13px] text-[#263238]/60">
            Pessoas que estão na estadia com você.
          </p>
          <div className="space-y-3">
            {acompanhantes.map((nomeAcompanhante, i) => (
              <div key={`acompanhante-${i}`} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setAcompanhantes((prev) => prev.filter((_, idx) => idx !== i))
                  }
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#123D35]/15 bg-[#F8FAF8] text-[#123D35]"
                  aria-label={`Remover acompanhante ${i + 1}`}
                >
                  <Minus className="h-5 w-5" />
                </button>
                <input
                  type="text"
                  value={nomeAcompanhante}
                  onChange={(e) =>
                    setAcompanhantes((prev) =>
                      prev.map((item, idx) => (idx === i ? e.target.value : item))
                    )
                  }
                  placeholder={`Nome do acompanhante ${i + 1}`}
                  className="min-h-[52px] w-full rounded-2xl border border-[#123D35]/15 bg-[#F8FAF8] px-4 text-[16px] text-[#123D35] outline-none ring-[#18B8B0] placeholder:text-[#123D35]/35 focus:border-[#18B8B0] focus:ring-2"
                />
              </div>
            ))}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAcompanhantes((prev) => (prev.length >= 12 ? prev : [...prev, ""]))}
                disabled={acompanhantes.length >= 12}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#18B8B0] text-white disabled:opacity-40"
                aria-label="Adicionar acompanhante"
              >
                <Plus className="h-5 w-5" />
              </button>
              <p className="text-[13px] text-[#263238]/55">
                {acompanhantes.length >= 12
                  ? "Limite de 12 acompanhantes."
                  : acompanhantes.length
                    ? "Toque em + para incluir outra pessoa."
                    : "Toque em + para incluir quem está com você."}
              </p>
            </div>
          </div>
        </section>

        <section
          className="rounded-3xl border-2 border-[#b42318]/35 bg-[#fff5f5] p-5 shadow-[0_10px_28px_-20px_rgba(180,35,24,0.2)]"
          aria-label="Aviso crítico sobre piscina e crianças"
        >
          <div className="mb-2 flex items-center gap-2 text-[#b42318]">
            <AlertTriangle className="h-5 w-5 shrink-0" strokeWidth={2.25} />
            <p className="text-[11px] font-bold uppercase tracking-[0.14em]">Aviso crítico · piscina</p>
          </div>
          <h2
            className="mb-3 text-lg font-semibold leading-snug text-[#7a271a]"
            style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
          >
            Pais responsáveis pelos filhos na piscina
          </h2>
          <p className="text-[14px] leading-relaxed text-[#7a271a]/95">{CHECKIN_POOL_CHILDREN_ALERT}</p>
        </section>

        <section
          className="rounded-3xl border border-[#D7B77A]/60 bg-[#fffaf0] p-5 shadow-[0_10px_28px_-20px_rgba(138,90,0,0.25)]"
          aria-label="Avisos importantes"
        >
          <div className="mb-3 flex items-center gap-2 text-[#8a5a00]">
            <Info className="h-5 w-5 shrink-0" strokeWidth={2.25} />
            <p className="text-[11px] font-bold uppercase tracking-[0.14em]">Avisos importantes</p>
          </div>
          <div className="space-y-3">
            {checkinNotices.map((n) => (
              <article key={n.id} className="rounded-2xl border border-[#D7B77A]/35 bg-white/70 p-4">
                <h3 className="mb-1.5 text-[14px] font-semibold leading-snug text-[#6b4700]">{n.title}</h3>
                <p className="text-[13px] leading-relaxed text-[#5c4310]/90">{n.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-[#18B8B0]/25 bg-white p-5 shadow-[0_10px_28px_-20px_rgba(18,61,53,0.3)]">
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#18B8B0]">
            Leitura rápida
          </p>
          <h2
            className="mb-3 text-lg font-semibold text-[#123D35]"
            style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
          >
            Regras principais
          </h2>
          <ul className="space-y-2.5">
            {checkinHighlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#18B8B0]/15 text-[#18B8B0]">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <span className="text-[14px] leading-snug text-[#263238]/90">{item}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setShowFullContract((v) => !v)}
            className="mt-4 flex min-h-[48px] w-full items-center justify-between rounded-2xl bg-[#F8FAF8] px-4 text-left text-[14px] font-semibold text-[#123D35]"
          >
            {showFullContract
              ? "Ocultar contrato completo"
              : `Ver contrato completo (${checkinClauses.length} cláusulas)`}
            <ChevronDown
              className={`h-5 w-5 shrink-0 transition-transform ${showFullContract ? "rotate-180" : ""}`}
            />
          </button>

          {showFullContract ? (
            <div className="mt-3 max-h-[48vh] space-y-3 overflow-y-auto overscroll-contain pr-1">
              {checkinClauses.map((c) => (
                <article key={c.id} className="rounded-2xl border border-[#123D35]/06 bg-[#F8FAF8] p-4">
                  <h3 className="mb-2 text-[14px] font-semibold leading-snug text-[#123D35]">{c.title}</h3>
                  <p className="text-[13px] leading-relaxed text-[#263238]/80">{c.body}</p>
                </article>
              ))}
            </div>
          ) : null}
        </section>

        <section className="rounded-3xl border border-[#123D35]/08 bg-white p-5 shadow-[0_10px_28px_-20px_rgba(18,61,53,0.3)]">
          <h2
            className="mb-2 text-lg font-semibold text-[#123D35]"
            style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
          >
            Fotos / comprovantes
          </h2>
          <p className="mb-4 text-[13px] text-[#263238]/60">
            Opcional · até {MAX_PHOTOS} fotos (avarias na entrada, inventário, etc.).
          </p>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            capture="environment"
            multiple
            className="hidden"
            onChange={(e) => {
              void onPhotosSelected(e.target.files);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={photos.length >= MAX_PHOTOS}
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border border-[#123D35]/15 bg-[#F8FAF8] text-[15px] font-semibold text-[#123D35] disabled:opacity-50"
          >
            <Camera className="h-5 w-5" />
            Adicionar fotos
          </button>
          {photos.length ? (
            <div className="mt-4 grid grid-cols-3 gap-2">
              {photos.map((src, i) => (
                <div key={`${i}-${src.slice(0, 24)}`} className="relative aspect-square overflow-hidden rounded-xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={`Foto ${i + 1}`} className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setPhotos((prev) => prev.filter((_, idx) => idx !== i))}
                    className="absolute right-1 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-black/55 text-white"
                    aria-label="Remover foto"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          ) : null}
        </section>

        <section className="rounded-3xl border border-[#123D35]/08 bg-white p-5 shadow-[0_10px_28px_-20px_rgba(18,61,53,0.3)]">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2
              className="text-lg font-semibold text-[#123D35]"
              style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
            >
              Assinatura
            </h2>
            <button
              type="button"
              onClick={clearSignature}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 text-sm font-medium text-[#123D35]/70"
            >
              <Eraser className="h-4 w-4" />
              Limpar
            </button>
          </div>
          <p className="mb-3 text-[13px] text-[#263238]/60">Assine com o dedo — substitui o papel impresso.</p>
          <div className="overflow-hidden rounded-2xl border-2 border-dashed border-[#123D35]/25 bg-white touch-none">
            <canvas
              ref={canvasRef}
              className="block w-full touch-none"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
            />
          </div>

          <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-2xl bg-[#F8FAF8] p-4">
            <input
              type="checkbox"
              checked={form.aceite}
              onChange={(e) => setForm((f) => ({ ...f, aceite: e.target.checked }))}
              className="mt-1 h-6 w-6 shrink-0 rounded border-[#123D35]/30 text-[#18B8B0] focus:ring-[#18B8B0]"
            />
            <span className="text-[13px] leading-relaxed text-[#263238]/85">{CHECKIN_DECLARATION}</span>
          </label>
        </section>

        {error ? (
          <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
            {error}
          </p>
        ) : null}

        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#123D35]/08 bg-[#F8FAF8]/95 px-4 py-3 backdrop-blur-md">
          <div className="mx-auto max-w-lg">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-[#18B8B0] px-5 text-[17px] font-bold text-white shadow-lg shadow-[#18B8B0]/25 disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Enviando…
                </>
              ) : (
                "Assinar e concluir check-in"
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
