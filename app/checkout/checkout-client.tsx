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
  ArrowLeft,
  Camera,
  CheckCircle2,
  Eraser,
  Loader2,
  LogOut,
  X,
} from "lucide-react";
import { filesToDataUrls, MAX_PHOTOS } from "@/lib/photo-upload";

type FormState = {
  nome: string;
  email: string;
  telefone: string;
  tudoBem: boolean | null;
  teveProblema: boolean | null;
  problemaDetalhe: string;
  sugestoes: string;
};

export default function CheckoutClient() {
  const [form, setForm] = useState<FormState>({
    nome: "",
    email: "",
    telefone: "",
    tudoBem: null,
    teveProblema: null,
    problemaDetalhe: "",
    sugestoes: "",
  });
  const [photos, setPhotos] = useState<string[]>([]);
  const [hasStroke, setHasStroke] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [logOpen, setLogOpen] = useState(false);
  const [logLines, setLogLines] = useState<string[]>([]);
  const [logFailed, setLogFailed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<{ submittedAtLocal: string; emailsSent: boolean } | null>(null);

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
    if (form.tudoBem === null) {
      setError("Informe se tudo correu bem na estadia.");
      return;
    }
    if (form.teveProblema === null) {
      setError("Informe se houve algum problema.");
      return;
    }
    if (form.teveProblema && form.problemaDetalhe.trim().length < 3) {
      setError("Descreva brevemente o problema.");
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
      await sleep(280);

      pushLog(`Avaliação: tudo correu bem? ${form.tudoBem ? "Sim" : "Não"}`);
      pushLog(`Houve algum problema? ${form.teveProblema ? "Sim" : "Não"}`);
      if (form.teveProblema) {
        pushLog("Registrando detalhe do problema...");
      }
      if (form.sugestoes.trim()) {
        pushLog("Registrando sugestões...");
      }
      await sleep(320);

      pushLog("Capturando assinatura (imagem PNG)...");
      const signatureDataUrl = canvasRef.current.toDataURL("image/png");
      await sleep(320);

      pushLog("Montando registro de saída com data e horário...");
      await sleep(280);

      pushLog("Salvando check-out...");
      pushLog("Enviando para contratos@ibiunature.com.br...");
      pushLog(`Enviando cópia para ${email}...`);
      pushLog("Anexando assinatura como imagem (Mailgun)...");
      if (photos.length) {
        pushLog(`Anexando ${photos.length} foto(s)/comprovante(s)...`);
      }

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome,
          email,
          telefone,
          tudoBem: form.tudoBem,
          teveProblema: form.teveProblema,
          problemaDetalhe: form.problemaDetalhe.trim(),
          sugestoes: form.sugestoes.trim(),
          signatureDataUrl,
          photoDataUrls: photos,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        submittedAtLocal?: string;
        emailsSent?: boolean;
      };
      if (!res.ok) {
        throw new Error(data.error || "Não foi possível concluir o check-out.");
      }

      if (data.emailsSent === false) {
        pushLog("Check-out salvo. O e-mail não foi confirmado pelo Mailgun.");
      } else {
        pushLog("E-mails enviados com sucesso.");
      }
      pushLog(`Registro: ${data.submittedAtLocal || "ok"}`);
      pushLog("CHECK-OUT CONCLUÍDO.");
      await sleep(700);
      setDone({
        submittedAtLocal: data.submittedAtLocal || "",
        emailsSent: data.emailsSent !== false,
      });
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
      <div className="min-h-screen bg-[#F8FAF8] px-4 py-10">
        <div className="mx-auto max-w-md rounded-3xl border border-[#123D35]/10 bg-white p-7 text-center shadow-[0_16px_40px_-24px_rgba(18,61,53,0.35)]">
          <CheckCircle2 className="mx-auto mb-4 h-14 w-14 text-[#18B8B0]" strokeWidth={1.5} />
          <h1
            className="mb-2 text-2xl font-bold text-[#123D35]"
            style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
          >
            Check-out concluído
          </h1>
          <p className="mb-4 text-[15px] leading-relaxed text-[#263238]/75">
            Obrigado pelo feedback.
            {done.submittedAtLocal ? (
              <>
                {" "}
                Registro: <strong className="text-[#123D35]">{done.submittedAtLocal}</strong>.
              </>
            ) : null}
          </p>
          <p className="mb-6 text-sm leading-relaxed text-[#263238]/60">
            {done.emailsSent ? (
              <>
                Enviamos assinatura, dados e anexos para o seu e-mail e para{" "}
                <span className="font-medium text-[#123D35]">contratos@ibiunature.com.br</span>.
              </>
            ) : (
              <>
                O check-out ficou registrado. A cópia por e-mail não foi confirmada agora; a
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
    <div className="min-h-screen bg-[#F8FAF8] pb-28">
      {logOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-label="Log do check-out"
        >
          <div className="flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-[#1f2a28] bg-[#0b0f0e] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#1f2a28] px-4 py-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#18B8B0]">
                  checkout · processo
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
            IBIUNATURE AQUA · Saída
          </p>
          <h1
            className="mb-2 flex items-center gap-2 text-[1.85rem] font-bold leading-tight text-white"
            style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
          >
            <LogOut className="h-7 w-7 text-[#18B8B0]" strokeWidth={1.75} />
            Check-out
          </h1>
          <p className="max-w-sm text-[15px] leading-relaxed text-white/85">
            Dados, feedback, fotos/comprovantes e assinatura — enviamos tudo por e-mail.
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
                placeholder="para receber a cópia"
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
            className="mb-4 text-lg font-semibold text-[#123D35]"
            style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
          >
            Como foi a estadia?
          </h2>

          <p className="mb-2 text-[13px] font-medium text-[#123D35]/80">Tudo correu bem?</p>
          <div className="mb-5 grid grid-cols-2 gap-2">
            {[
              { value: true, label: "Sim" },
              { value: false, label: "Não" },
            ].map((opt) => (
              <button
                key={String(opt.value)}
                type="button"
                onClick={() => setForm((f) => ({ ...f, tudoBem: opt.value }))}
                className={
                  "min-h-[52px] rounded-2xl border text-[15px] font-semibold transition " +
                  (form.tudoBem === opt.value
                    ? "border-[#18B8B0] bg-[#18B8B0] text-white"
                    : "border-[#123D35]/12 bg-[#F8FAF8] text-[#123D35]")
                }
              >
                {opt.label}
              </button>
            ))}
          </div>

          <p className="mb-2 text-[13px] font-medium text-[#123D35]/80">Houve algum problema?</p>
          <div className="mb-4 grid grid-cols-2 gap-2">
            {[
              { value: false, label: "Não" },
              { value: true, label: "Sim" },
            ].map((opt) => (
              <button
                key={String(opt.value)}
                type="button"
                onClick={() =>
                  setForm((f) => ({
                    ...f,
                    teveProblema: opt.value,
                    problemaDetalhe: opt.value ? f.problemaDetalhe : "",
                  }))
                }
                className={
                  "min-h-[52px] rounded-2xl border text-[15px] font-semibold transition " +
                  (form.teveProblema === opt.value
                    ? "border-[#18B8B0] bg-[#18B8B0] text-white"
                    : "border-[#123D35]/12 bg-[#F8FAF8] text-[#123D35]")
                }
              >
                {opt.label}
              </button>
            ))}
          </div>

          {form.teveProblema ? (
            <label className="mb-4 block">
              <span className="mb-1.5 block text-[13px] font-medium text-[#123D35]/80">
                Conte o que aconteceu
              </span>
              <textarea
                value={form.problemaDetalhe}
                onChange={(e) => setForm((f) => ({ ...f, problemaDetalhe: e.target.value }))}
                rows={4}
                placeholder="Descreva o problema com objetividade"
                className="w-full rounded-2xl border border-[#123D35]/15 bg-[#F8FAF8] px-4 py-3 text-[16px] text-[#123D35] outline-none ring-[#18B8B0] placeholder:text-[#123D35]/35 focus:border-[#18B8B0] focus:ring-2"
              />
            </label>
          ) : null}

          <label className="block">
            <span className="mb-1.5 block text-[13px] font-medium text-[#123D35]/80">
              Quer deixar uma sugestão? (opcional)
            </span>
            <textarea
              value={form.sugestoes}
              onChange={(e) => setForm((f) => ({ ...f, sugestoes: e.target.value }))}
              rows={4}
              placeholder="Ideias para melhorar a experiência"
              className="w-full rounded-2xl border border-[#123D35]/15 bg-[#F8FAF8] px-4 py-3 text-[16px] text-[#123D35] outline-none ring-[#18B8B0] placeholder:text-[#123D35]/35 focus:border-[#18B8B0] focus:ring-2"
            />
          </label>
        </section>

        <section className="rounded-3xl border border-[#123D35]/08 bg-white p-5 shadow-[0_10px_28px_-20px_rgba(18,61,53,0.3)]">
          <h2
            className="mb-2 text-lg font-semibold text-[#123D35]"
            style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
          >
            Fotos / comprovantes
          </h2>
          <p className="mb-4 text-[13px] text-[#263238]/60">
            Opcional · até {MAX_PHOTOS} fotos (avarias, limpeza, comprovantes).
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
              onClick={resizeCanvas}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 text-sm font-medium text-[#123D35]/70"
            >
              <Eraser className="h-4 w-4" />
              Limpar
            </button>
          </div>
          <p className="mb-3 text-[13px] text-[#263238]/60">Assine com o dedo — enviada no e-mail.</p>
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
                "Assinar e concluir check-out"
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
