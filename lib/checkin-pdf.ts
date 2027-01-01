import path from "node:path";
import PDFDocument from "pdfkit";
import {
  CHECKIN_CONTRACT_VERSION,
  CHECKIN_LOCADOR,
  getCheckinContract,
  type CheckinContractContent,
} from "@/lib/checkin-contrato";
import type { CheckinDetail } from "@/lib/checkin-types";

const GREEN = "#123D35";
const TEAL = "#18B8B0";
const TEXT = "#263238";
const MUTED = "#6b7a76";
const LINE = "#dfe7e3";
const SOFT = "#F4F7F5";
const RED_BG = "#fff5f5";
const RED = "#b42318";
const AMBER_BG = "#fffaf0";
const AMBER = "#8a5a00";

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN = 46;
const CONTENT_W = PAGE_W - MARGIN * 2;
const BOTTOM = PAGE_H - 58;

function parseImage(dataUrl: string): Buffer | null {
  const match = /^data:image\/(?:png|jpe?g);base64,(.+)$/i.exec(dataUrl || "");
  if (!match) return null;
  try {
    return Buffer.from(match[1], "base64");
  } catch {
    return null;
  }
}

function emailStatus(status: string | null) {
  if (status === "accepted") return "enviado";
  if (status === "failed") return "falhou";
  return "sem registro";
}

export function checkinPdfFilename(detail: CheckinDetail) {
  const slug = detail.nome
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase()
    .slice(0, 60);
  const day = detail.signedAt.slice(0, 10);
  return `checkin-${slug || "hospede"}-${day}.pdf`;
}

export async function buildCheckinPdf(detail: CheckinDetail): Promise<Buffer> {
  const { content, exact } = getCheckinContract(detail.contractVersion);
  const current = getCheckinContract(CHECKIN_CONTRACT_VERSION).content;
  // Check-ins assinados em versão anterior recebem as regras vigentes como termo principal;
  // o texto originalmente aceito fica preservado em anexo, junto com a assinatura.
  const signedOlderVersion = content.version !== current.version;
  const mainContract = signedOlderVersion ? current : content;

  const doc = new PDFDocument({
    size: "A4",
    margins: { top: MARGIN, bottom: 58, left: MARGIN, right: MARGIN },
    bufferPages: true,
    info: {
      Title: `Check-in ${detail.nome} — Ibiunature Aqua`,
      Author: "Ibiunature Aqua Resort",
      Subject: `Termo de check-in digital v${detail.contractVersion}`,
    },
  });

  const chunks: Buffer[] = [];
  const finished = new Promise<Buffer>((resolve, reject) => {
    doc.on("data", (c: Buffer) => chunks.push(c));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);
  });

  let y = 0;

  function ensure(space: number) {
    if (y + space > BOTTOM) {
      doc.addPage();
      y = MARGIN;
    }
  }

  function sectionTitle(label: string) {
    ensure(46);
    y += 10;
    doc.font("Helvetica-Bold").fontSize(10).fillColor(TEAL);
    doc.text(label.toUpperCase(), MARGIN, y, { characterSpacing: 1.1 });
    y = doc.y + 4;
    doc.moveTo(MARGIN, y).lineTo(PAGE_W - MARGIN, y).lineWidth(0.8).strokeColor(LINE).stroke();
    y += 10;
  }

  function paragraph(text: string, opts: { size?: number; color?: string; bold?: boolean; indent?: number } = {}) {
    const size = opts.size ?? 9.5;
    const indent = opts.indent ?? 0;
    doc.font(opts.bold ? "Helvetica-Bold" : "Helvetica").fontSize(size);
    const h = doc.heightOfString(text, { width: CONTENT_W - indent, lineGap: 2 });
    ensure(Math.min(h, 60));
    doc.fillColor(opts.color ?? TEXT);
    doc.text(text, MARGIN + indent, y, { width: CONTENT_W - indent, lineGap: 2 });
    y = doc.y + 6;
  }

  function box(title: string, body: string, colors: { bg: string; accent: string }) {
    doc.font("Helvetica-Bold").fontSize(9.5);
    const titleH = doc.heightOfString(title, { width: CONTENT_W - 24 });
    doc.font("Helvetica").fontSize(9);
    const bodyH = doc.heightOfString(body, { width: CONTENT_W - 24, lineGap: 2 });
    const h = titleH + bodyH + 22;
    ensure(h + 8);
    doc.roundedRect(MARGIN, y, CONTENT_W, h, 8).fillColor(colors.bg).fill();
    doc.rect(MARGIN, y + 6, 3, h - 12).fillColor(colors.accent).fill();
    doc.font("Helvetica-Bold").fontSize(9.5).fillColor(colors.accent);
    doc.text(title, MARGIN + 14, y + 9, { width: CONTENT_W - 24 });
    doc.font("Helvetica").fontSize(9).fillColor(TEXT);
    doc.text(body, MARGIN + 14, y + 9 + titleH + 4, { width: CONTENT_W - 24, lineGap: 2 });
    y += h + 8;
  }

  // ---------- Cabeçalho ----------
  const heroPath = path.join(process.cwd(), "public", "assets", "resort-pool.jpg");
  const HERO_H = 128;
  try {
    doc.save();
    doc.rect(0, 0, PAGE_W, HERO_H).clip();
    doc.image(heroPath, 0, 0, { cover: [PAGE_W, HERO_H], align: "center", valign: "center" });
    doc.restore();
  } catch {
    doc.rect(0, 0, PAGE_W, HERO_H).fillColor(GREEN).fill();
  }
  doc.rect(0, 0, PAGE_W, HERO_H).fillOpacity(0.62).fillColor(GREEN).fill().fillOpacity(1);
  doc.font("Helvetica-Bold").fontSize(8.5).fillColor("#9BE7E2");
  doc.text("IBIUNATURE AQUA RESORT · CHECK-IN DIGITAL", MARGIN, 30, { characterSpacing: 1.4 });
  doc.font("Helvetica-Bold").fontSize(22).fillColor("#ffffff");
  doc.text("Termo de check-in e hospedagem", MARGIN, 46, { width: CONTENT_W });
  doc.font("Helvetica").fontSize(10).fillColor("#e6f1ee");
  doc.text(`Assinado em ${detail.signedAtLocal}`, MARGIN, 78, { width: CONTENT_W });
  doc.text(
    signedOlderVersion
      ? `Assinado na versão ${detail.contractVersion}  ·  Regras vigentes: versão ${current.version}  ·  Registro ${detail.id}`
      : `Versão do termo: ${detail.contractVersion}${exact ? "" : " (texto da versão vigente)"}  ·  Registro ${detail.id}`,
    MARGIN,
    93,
    { width: CONTENT_W }
  );
  doc.font("Helvetica").fontSize(8.5).fillColor("#cfe3de");
  doc.text(
    `LOCADOR: ${CHECKIN_LOCADOR.nome} · CNPJ ${CHECKIN_LOCADOR.documento}`,
    MARGIN,
    108,
    { width: CONTENT_W }
  );
  y = HERO_H + 8;

  // ---------- Dados do hóspede ----------
  sectionTitle("Dados do hóspede");
  const fields: [string, string][] = [
    ["Nome", detail.nome],
    ["E-mail", detail.email],
    ["Telefone", detail.telefone],
    ["Assinado em", detail.signedAtLocal],
    ["Registro (UTC)", detail.signedAt],
    ["Versão do termo", detail.contractVersion],
  ];
  const colW = (CONTENT_W - 12) / 2;
  for (let i = 0; i < fields.length; i += 2) {
    const pair = fields.slice(i, i + 2);
    doc.font("Helvetica-Bold").fontSize(10);
    const rowH =
      Math.max(
        ...pair.map(([, v]) => doc.heightOfString(v, { width: colW })),
        12
      ) + 18;
    ensure(rowH);
    pair.forEach(([label, value], k) => {
      const x = MARGIN + k * (colW + 12);
      doc.font("Helvetica").fontSize(7.5).fillColor(MUTED).text(label.toUpperCase(), x, y, {
        characterSpacing: 0.6,
      });
      doc.font("Helvetica-Bold").fontSize(10).fillColor(GREEN).text(value, x, y + 11, { width: colW });
    });
    y += rowH;
  }
  doc.font("Helvetica").fontSize(7.5).fillColor(MUTED).text("CÓDIGO DO REGISTRO", MARGIN, y, {
    characterSpacing: 0.6,
  });
  doc.font("Helvetica").fontSize(9).fillColor(TEXT).text(detail.id, MARGIN, y + 11);
  y += 28;

  // ---------- Acompanhantes ----------
  sectionTitle(`Acompanhantes (${detail.companions.length})`);
  if (detail.companions.length) {
    detail.companions.forEach((nome, i) => paragraph(`${i + 1}. ${nome}`, { indent: 4 }));
  } else {
    paragraph("Nenhum acompanhante informado.", { color: MUTED });
  }

  // ---------- Envio dos e-mails ----------
  sectionTitle("Registro do envio");
  paragraph(
    `Cópia para contratos${detail.emailContratosTo ? ` (${detail.emailContratosTo})` : ""}: ${emailStatus(
      detail.emailContratosStatus
    )}   ·   Cópia para o hóspede (${detail.email}): ${emailStatus(detail.emailHospedeStatus)}`,
    { size: 9 }
  );

  function writeContract(c: CheckinContractContent) {
    box("Aviso crítico — piscina e crianças", c.poolChildrenAlert, { bg: RED_BG, accent: RED });
    for (const n of c.notices) {
      box(n.title, n.body, { bg: AMBER_BG, accent: AMBER });
    }

    ensure(30);
    doc.font("Helvetica-Bold").fontSize(10).fillColor(GREEN).text("Ciência das regras principais", MARGIN, y);
    y = doc.y + 6;
    for (const h of c.highlights) {
      doc.font("Helvetica").fontSize(9);
      const hh = doc.heightOfString(h, { width: CONTENT_W - 14, lineGap: 1.5 });
      ensure(hh + 3);
      doc.fillColor(TEAL).text("•", MARGIN, y);
      doc.fillColor(TEXT).text(h, MARGIN + 12, y, { width: CONTENT_W - 14, lineGap: 1.5 });
      y = doc.y + 3;
    }
    y += 6;

    doc.font("Helvetica-Bold").fontSize(10).fillColor(GREEN);
    ensure(24);
    doc.text("Cláusulas", MARGIN, y);
    y = doc.y + 6;
    for (const cl of c.clauses) {
      ensure(50);
      doc.font("Helvetica-Bold").fontSize(9.5).fillColor(GREEN).text(cl.title, MARGIN, y, { width: CONTENT_W });
      y = doc.y + 3;
      paragraph(cl.body, { size: 9 });
    }
  }

  // ---------- Termo ----------
  sectionTitle(
    signedOlderVersion
      ? `Regras do check-in — versão vigente ${current.version}`
      : `Termo aceito — versão ${content.version}`
  );
  if (!exact) {
    paragraph(
      `O check-in foi assinado na versão ${detail.contractVersion}, cujo texto integral não está arquivado. Abaixo consta o texto da versão vigente (${content.version}).`,
      { size: 8.5, color: MUTED }
    );
  }
  if (signedOlderVersion) {
    paragraph(
      `Este check-in foi assinado em ${detail.signedAtLocal}, quando o termo estava na versão ${content.version}. As regras abaixo são as vigentes (versão ${current.version}) e valem para esta estadia. O texto da versão ${content.version}, aceito na assinatura, está reproduzido no anexo ao final.`,
      { size: 8.5, color: MUTED }
    );
  }
  writeContract(mainContract);
  if (signedOlderVersion) {
    box(`Declaração vigente — versão ${current.version}`, current.declaration, { bg: SOFT, accent: GREEN });
  }

  // ---------- Declaração e assinatura ----------
  sectionTitle("Declaração e assinatura");
  box(
    signedOlderVersion ? `Aceite do hóspede — versão ${content.version}` : "Aceite do hóspede",
    content.declaration,
    { bg: SOFT, accent: GREEN }
  );

  const signature = parseImage(detail.signatureDataUrl);
  const SIG_H = 120;
  ensure(SIG_H + 58);
  doc.font("Helvetica").fontSize(7.5).fillColor(MUTED).text("ASSINATURA MANUSCRITA DIGITAL", MARGIN, y, {
    characterSpacing: 0.6,
  });
  y += 12;
  doc.roundedRect(MARGIN, y, 300, SIG_H, 8).lineWidth(0.8).strokeColor(LINE).stroke();
  if (signature) {
    try {
      doc.image(signature, MARGIN + 8, y + 8, { fit: [284, SIG_H - 16], align: "center", valign: "center" });
    } catch {
      doc.font("Helvetica").fontSize(9).fillColor(MUTED).text("Assinatura indisponível.", MARGIN + 12, y + 52);
    }
  }
  y += SIG_H + 8;
  doc.font("Helvetica-Bold").fontSize(10).fillColor(GREEN).text(detail.nome, MARGIN, y);
  doc.font("Helvetica").fontSize(8.5).fillColor(MUTED).text(
    `${detail.email} · ${detail.telefone} · assinado em ${detail.signedAtLocal}`,
    MARGIN,
    doc.y + 2,
    { width: CONTENT_W }
  );
  y = doc.y + 6;

  // ---------- Anexo: texto originalmente aceito (versões anteriores) ----------
  if (signedOlderVersion) {
    doc.addPage();
    y = MARGIN;
    sectionTitle(`Anexo — termo aceito na assinatura (versão ${content.version})`);
    paragraph(
      `Texto integral da versão ${content.version}, vigente quando este check-in foi assinado em ${detail.signedAtLocal}.`,
      { size: 8.5, color: MUTED }
    );
    writeContract(content);
  }

  // ---------- Fotos ----------
  sectionTitle(`Fotos e comprovantes (${detail.photos.length})`);
  if (!detail.photos.length) {
    paragraph("Nenhuma foto enviada neste check-in.", { color: MUTED });
  } else {
    const gap = 12;
    const cell = (CONTENT_W - gap) / 2;
    const cellH = cell * 0.75;
    let col = 0;
    for (let i = 0; i < detail.photos.length; i++) {
      const img = parseImage(detail.photos[i]);
      if (col === 0) ensure(cellH + 18);
      const x = MARGIN + col * (cell + gap);
      doc.roundedRect(x, y, cell, cellH, 6).fillColor(SOFT).fill();
      if (img) {
        try {
          doc.save();
          doc.roundedRect(x, y, cell, cellH, 6).clip();
          doc.image(img, x, y, { cover: [cell, cellH], align: "center", valign: "center" });
          doc.restore();
        } catch {
          doc.font("Helvetica").fontSize(8).fillColor(MUTED).text("Imagem indisponível", x + 8, y + 8);
        }
      }
      doc.font("Helvetica").fontSize(7.5).fillColor(MUTED).text(`Foto ${i + 1}`, x, y + cellH + 3);
      col = col === 0 ? 1 : 0;
      if (col === 0) y += cellH + 18;
    }
    if (col === 1) y += cellH + 18;
  }

  // ---------- Rodapé em todas as páginas ----------
  const range = doc.bufferedPageRange();
  for (let i = range.start; i < range.start + range.count; i++) {
    doc.switchToPage(i);
    doc.page.margins.bottom = 0;
    const fy = PAGE_H - 40;
    doc.moveTo(MARGIN, fy).lineTo(PAGE_W - MARGIN, fy).lineWidth(0.6).strokeColor(LINE).stroke();
    doc.font("Helvetica").fontSize(7.5).fillColor(MUTED);
    doc.text(
      `Check-in digital Ibiunature Aqua · ${detail.nome} · registro ${detail.id}`,
      MARGIN,
      fy + 8,
      { width: CONTENT_W - 70, lineBreak: false }
    );
    doc.text(`Página ${i + 1} de ${range.count}`, PAGE_W - MARGIN - 70, fy + 8, {
      width: 70,
      align: "right",
      lineBreak: false,
    });
  }

  doc.end();
  return finished;
}
