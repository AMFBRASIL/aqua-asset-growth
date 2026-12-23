/** Termo rápido de check-in — baseado no Contrato de Locação por Temporada IBIUNATURE AQUA */

export const CHECKIN_CONTRACT_VERSION = "2.3";

export const CHECKIN_LOCADOR = {
  nome: "Hotel Unistays",
  documento: "23.250.168/0001-50",
  endereco: "R. Eliseu José Pereira",
  email: "promautone@gmail.com",
};

export type CheckinClause = {
  id: string;
  title: string;
  body: string;
};

/** Destaques para leitura rápida no celular (ciência das regras principais) */
export const checkinHighlights: string[] = [
  "PISCINA: pais/responsáveis são os únicos responsáveis pelas crianças — supervisão direta e contínua obrigatória; menores desacompanhados são proibidos",
  "O resort NÃO oferece monitoria infantil nem salva-vidas exclusivo por unidade",
  "Piscina somente até as 22h00",
  "Check-out impreterivelmente até as 12h00",
  "Música/som somente até as 18h00",
  "Festas e eventos proibidos sem autorização",
  "Capacidade máxima da unidade deve ser respeitada",
  "Hóspede excedente (quando autorizado): valor informado pelos proprietários no dia",
  "Churrasqueira do apartamento: privativa",
  "Áreas externas e de lazer: compartilhadas",
  "Danos e avarias: responsabilidade de quem os causar",
  "Proibido fumar dentro do apartamento — se constatado na limpeza: multa de R$ 500,00 pela higienização",
  "Fumar na varanda é permitido, desde que NÃO se joguem bitucas na área externa nem no lago de peixes",
  "Pets de pequeno porte: permitidos · NÃO podem subir no sofá · não sujar o apartamento · tutor responsável por qualquer dano ou problema",
  "Regras do IBIUNATURE AQUA RESORT: cumprimento obrigatório",
];

/** Aviso crítico exibido em destaque na tela de check-in */
export const CHECKIN_POOL_CHILDREN_ALERT =
  "Responsabilidade na piscina: crianças e adolescentes só podem permanecer na piscina e áreas aquáticas sob supervisão direta e contínua dos pais ou responsáveis legais. É proibido deixar menores desacompanhados. O IBIUNATURE AQUA RESORT não oferece monitoria infantil. Acidentes decorrentes de falta de supervisão são de responsabilidade exclusiva dos pais/responsáveis.";

/**
 * Cláusulas essenciais condensadas do contrato original —
 * check-in digital na entrada (sem papel impresso).
 * Valores/datas da reserva específica ficam no contrato da reserva;
 * aqui o hóspede aceita as regras de uso e convivência.
 */
export const checkinClauses: CheckinClause[] = [
  {
    id: "partes-objeto",
    title: "1. Partes e objeto",
    body: `LOCADOR: ${CHECKIN_LOCADOR.nome}, CNPJ ${CHECKIN_LOCADOR.documento}, e-mail ${CHECKIN_LOCADOR.email}. LOCATÁRIO: o hóspede identificado neste formulário (nome, e-mail e telefone). Objeto: locação por temporada de apartamento no IBIUNATURE AQUA RESORT (Ibiúna/SP), para hospedagem temporária do LOCATÁRIO e pessoas cadastradas, respeitado o limite de ocupação. A unidade é privativa; áreas externas e de lazer são compartilhadas. Não constitui residência permanente nem direito de permanência após o período contratado.`,
  },
  {
    id: "horarios",
    title: "2. Check-in, check-out e permanência",
    body: "O horário de saída (check-out) deve ser rigorosamente respeitado — em regra até as 12h00 — para limpeza, vistoria e preparação da unidade. Prorrogação só com autorização expressa do LOCADOR, sujeita a disponibilidade e cobrança adicional. Permanência não autorizada após o horário poderá gerar cobrança proporcional ou de nova diária, sem prejuízo de perdas e danos.",
  },
  {
    id: "ocupacao-visitantes",
    title: "3. Capacidade, hóspedes e visitantes",
    body: "A capacidade máxima da unidade (adultos + crianças) deve ser respeitada. Pessoas além do limite sem autorização do LOCADOR não são permitidas. Hóspedes excedentes ou não informados que pernoitem poderão gerar cobrança adicional por pessoa/dia — o valor será analisado e informado pelos proprietários no dia, pois varia conforme a temporada e a disponibilidade —, além da retirada imediata quando ultrapassada a capacidade ou houver risco. Visitantes seguem as normas de identificação do resort; não têm autorização automática para pernoitar. É proibido usar visitantes para festa, evento ou reunião incompatível com a reserva. O LOCATÁRIO responde por todas as pessoas vinculadas à reserva.",
  },
  {
    id: "inventario-danos",
    title: "4. Inventário, vistoria, chave e avarias",
    body: "O apartamento é entregue com móveis, equipamentos e utensílios em funcionamento (TV, eletrodomésticos, sofá, mesa/cadeiras, geladeira, louças, chave, cafeteira, camas etc., conforme unidade). Divergências ou defeitos devem ser comunicados na entrada ou assim que constatados. Poderá haver vistoria fotográfica/vídeo antes e após a estadia, com finalidade patrimonial. O LOCATÁRIO responde por danos causados por si, familiares, acompanhantes, visitantes, crianças ou animais — reparação ou reposição mediante comprovação; desgaste natural não é dano. Entrega-se 1 chave; cópias sem autorização são proibidas; perda pode gerar cobrança de reposição/fechadura.",
  },
  {
    id: "som-festas",
    title: "5. Som, música e festas",
    body: "Músicas e equipamentos de som somente até as 18h00, em volume razoável. Após as 18h00 é proibido uso de caixas de som, aparelhos de música ou equipamento sonoro em volume perceptível fora da unidade (apartamento, varandas e áreas comuns). Conversas normais nas áreas comuns são permitidas sem gritaria ou algazarra. Festas, eventos, confraternizações abertas ou reuniões com pessoas não cadastradas são proibidas sem autorização prévia e expressa. A churrasqueira da unidade é privativa; espaço coletivo depende de disponibilidade/reserva.",
  },
  {
    id: "lazer-piscina",
    title: "6. Áreas de lazer e piscina",
    body: "A hospedagem dá acesso às áreas compartilhadas do resort (piscina aquecida, beach tennis, salão de jogos, mini mercado, pomar, fireplace, jardins, lago, estacionamento e demais espaços), observadas as regras de cada local. Em regra, áreas comuns podem ser usadas 24h de forma silenciosa e segura. EXCEÇÃO — PISCINA: funcionamento somente até as 22h00; após esse horário fica fechada para limpeza/manutenção — uso proibido no fechamento. Mini mercado: produtos não incluídos na hospedagem; pagar o que retirar.",
  },
  {
    id: "pais-piscina",
    title: "7. Responsabilidade dos pais — piscina e áreas aquáticas (regra crítica)",
    body: "Crianças e adolescentes nas áreas de piscina e lazer aquático são de responsabilidade EXCLUSIVA e INTEGRAL dos pais ou responsáveis legais. A supervisão deve ser DIRETA e CONTÍNUA — o responsável deve permanecer junto à criança, atento e em condições de intervir imediatamente. É EXPRESSAMENTE PROIBIDO deixar menores desacompanhados na piscina, na borda, em decks ou áreas molhadas. O IBIUNATURE AQUA RESORT NÃO oferece serviço de monitoria infantil nem assume a guarda ou vigilância de menores. Acidentes, afogamentos, lesões ou quaisquer danos decorrentes de falta ou falha de supervisão são de responsabilidade exclusiva dos pais/responsáveis, que declaram estar cientes dos riscos inerentes ao uso de piscinas. Cumprir placas de segurança e orientações da administração.",
  },
  {
    id: "criancas-animais",
    title: "8. Crianças em demais áreas e animais",
    body: "Além da piscina, crianças e adolescentes não podem permanecer desacompanhadas em quadra, fireplace, lago, estacionamento, varandas, escadas, jardins, áreas externas e demais locais de risco. Pets de pequeno porte são permitidos, desde que sob responsabilidade integral do tutor: é PROIBIDO o animal subir no sofá ou nas camas; é PROIBIDO sujar o apartamento (dejetos, pelos excessivos, odores, marcas). O tutor deve recolher dejetos, evitar latidos excessivos, impedir danos e manter higiene. Qualquer dano, sujeira extraordinária, higienização especial ou problema causado pelo pet será cobrado do responsável pela reserva.",
  },
  {
    id: "espacos-naturais",
    title: "9. Fireplace, pomar, jardins, lago e estacionamento",
    body: "Fireplace: uso responsável; proibido lançar plásticos, lixo ou materiais inadequados; crianças acompanhadas. Pomar/jardins/lago: preservar; proibido danificar plantas, jogar lixo, bitucas de cigarro ou quaisquer objetos no lago; frutas do pomar só de forma moderada. Estacionamento: apenas locais indicados; não bloquear acessos/portões/vagas; veículos fechados, sem objetos de valor expostos.",
  },
  {
    id: "fumo",
    title: "10. Fumo — apartamento e varanda",
    body: "É PROIBIDO fumar dentro do apartamento (ambientes internos). Caso a equipe de limpeza constate odor, resíduos ou indícios de fumo no interior da unidade, será cobrada multa de R$ 500,00 (quinhentos reais) destinada à higienização extraordinária, sem prejuízo de outras cobranças se houver danos. Fumar na varanda é permitido, desde que o LOCATÁRIO e acompanhantes NÃO joguem bitucas de cigarro (nem filtros, cinzas ou embalagens) na área externa do empreendimento e, em hipótese alguma, no lago de peixes. Bitucas devem ser apagadas e descartadas em local adequado. O descumprimento poderá gerar cobrança adicional e medidas cabíveis.",
  },
  {
    id: "proibicoes",
    title: "11. Demais proibições",
    body: "É proibido: festas sem autorização; som após 18h em desacordo com este termo; fogos/rojões; atividades ou drogas ilícitas; retirar móveis/equipamentos; alterações elétricas/hidráulicas/estruturais; acessar áreas técnicas; danificar patrimônio; jogar lixo por janelas/varandas; acender fogo fora dos locais autorizados; perturbar hóspedes; ultrapassar ocupação autorizada; ceder/sublocar/transferir a unidade; uso comercial sem autorização; qualquer conduta que comprometa segurança ou tranquilidade.",
  },
  {
    id: "limpeza-despesas",
    title: "12. Limpeza, despesas e objetos pessoais",
    body: "Sujeira extraordinária, manchas ou serviço além da limpeza normal de troca poderão ser cobrados mediante comprovação — inclusive a multa de R$ 500,00 por fumo no interior do apartamento, quando constatado. Lixo deve ser acondicionado nos locais indicados. O valor da reserva inclui consumo normal de água, energia, gás, condomínio e internet quando disponibilizados; não inclui mini mercado, serviços extras, danos ou multas. Internet é comodidade; interrupções por fatores externos serão tratadas conforme a situação. Conferir pertences na saída; devolução de objetos esquecidos pode gerar custo ao LOCATÁRIO.",
  },
  {
    id: "obrigacoes-descumprimento",
    title: "13. Obrigações e descumprimento",
    body: "O LOCATÁRIO deve usar o imóvel conforme a finalidade, conservar bens, comunicar ocorrências, respeitar horários e demais hóspedes, informar as regras aos acompanhantes, devolver a unidade em condições compatíveis (salvo desgaste natural) e cumprir as normas do resort (placas, avisos e orientações). Infrações graves ou reiteradas — som após 18h, festas, excesso de hóspedes, danos, fumo no interior, bitucas na área externa/lago, agressões, áreas restritas, piscina, menores desacompanhados na piscina ou atos ilícitos — podem gerar advertência, interrupção da conduta e, quando justificável, encerramento antecipado, além de cobrança de danos/despesas/multas comprovadas.",
  },
  {
    id: "integracao-foro",
    title: "14. Comunicações, legislação e assinatura digital",
    body: "Condições negociadas por WhatsApp, e-mail ou meios eletrônicos integram a relação quando demonstrável o acordo. Normas internas do resort complementam este termo nas áreas comuns. Natureza: locação por temporada (Lei nº 8.245/1991 quando pertinente) e legislação brasileira. Foro conforme legislação aplicável. A assinatura digital neste formulário (nome, e-mail, telefone, data/hora e traço manuscrito), com cópia ao hóspede e a contratos@ibiunature.com.br, constitui aceite inequívoco deste termo de check-in, em substituição ao papel impresso na entrada.",
  },
];

export const CHECKIN_DECLARATION =
  "Declaro que li o presente termo de check-in (versão condensada das regras do Contrato de Locação por Temporada do IBIUNATURE AQUA RESORT), recebi as informações necessárias sobre a hospedagem e as normas de utilização, compreendi e aceito suas condições, e assumo responsabilidade pela minha estadia e pelos ocupantes vinculados a esta reserva.";

export function formatContractPlainText(params: {
  nome: string;
  email: string;
  telefone: string;
  signedAtIso: string;
  signedAtLocal: string;
  signatureDataUrl?: string;
  acompanhantes?: string[];
}): string {
  const acompanhantes = (params.acompanhantes || []).map((n) => n.trim()).filter(Boolean);
  const lines: string[] = [
    "IBIUNATURE AQUA RESORT — TERMO DE CHECK-IN DIGITAL",
    `Versão: ${CHECKIN_CONTRACT_VERSION}`,
    `LOCADOR: ${CHECKIN_LOCADOR.nome} · CNPJ ${CHECKIN_LOCADOR.documento}`,
    "",
    "LOCATÁRIO (hóspede)",
    `Nome: ${params.nome}`,
    `E-mail: ${params.email}`,
    `Telefone: ${params.telefone}`,
    `Assinado em: ${params.signedAtLocal}`,
    `Registro (ISO): ${params.signedAtIso}`,
    "",
    "ACOMPANHANTES",
    ...(acompanhantes.length
      ? acompanhantes.map((nome, i) => `${i + 1}. ${nome}`)
      : ["Nenhum acompanhante informado."]),
    "",
    "AVISO CRÍTICO — PISCINA E CRIANÇAS",
    CHECKIN_POOL_CHILDREN_ALERT,
    "",
    "CIÊNCIA DAS REGRAS PRINCIPAIS",
    ...checkinHighlights.map((h) => `• ${h}`),
    "",
    "CLÁUSULAS",
    "",
  ];

  for (const c of checkinClauses) {
    lines.push(c.title);
    lines.push(c.body);
    lines.push("");
  }

  lines.push("DECLARAÇÃO");
  lines.push(CHECKIN_DECLARATION);
  if (params.signatureDataUrl) {
    lines.push("Assinatura manuscrita digital: anexada (imagem).");
  }
  lines.push("");
  lines.push("— Documento gerado pelo check-in digital Ibiunature Aqua (sem papel impresso).");

  return lines.join("\n");
}

/** CID usado no HTML + anexo inline Mailgun (clientes de e-mail bloqueiam data: URLs) */
export const SIGNATURE_CID = "assinatura.png";

export function formatContractHtml(params: {
  nome: string;
  email: string;
  telefone: string;
  signedAtLocal: string;
  signedAtIso: string;
  /** Se true, usa cid:assinatura.png (anexo inline). Senão tenta data URL. */
  signatureInlineCid?: boolean;
  signatureDataUrl?: string;
  acompanhantes?: string[];
}): string {
  const acompanhantes = (params.acompanhantes || []).map((n) => n.trim()).filter(Boolean);
  const acompanhantesHtml = acompanhantes.length
    ? `<ul style="padding-left:18px;margin:0 0 18px;font-size:13px;line-height:1.6;">${acompanhantes
        .map((nome) => `<li>${escapeHtml(nome)}</li>`)
        .join("")}</ul>`
    : `<p style="margin:0 0 18px;font-size:13px;color:#666;">Nenhum acompanhante informado.</p>`;
  const highlightsHtml = checkinHighlights
    .map((h) => `<li style="margin:0 0 6px;">${escapeHtml(h)}</li>`)
    .join("");

  const clausesHtml = checkinClauses
    .map(
      (c) =>
        `<h3 style="color:#123D35;margin:18px 0 6px;font-size:15px;">${escapeHtml(c.title)}</h3>
         <p style="margin:0 0 10px;line-height:1.55;color:#263238;font-size:13px;">${escapeHtml(c.body)}</p>`
    )
    .join("");

  const signatureSrc = params.signatureInlineCid
    ? `cid:${SIGNATURE_CID}`
    : params.signatureDataUrl || "";

  const signatureBlock = signatureSrc
    ? `<p style="margin:16px 0 8px;font-size:14px;color:#123D35;"><strong>Assinatura:</strong></p>
       <img src="${signatureSrc}" alt="Assinatura digital" width="320" style="display:block;max-width:320px;width:100%;height:auto;border:1px solid #ddd;border-radius:8px;background:#fff;" />`
    : "";

  return `<!DOCTYPE html>
<html lang="pt-BR">
<body style="font-family:Arial,Helvetica,sans-serif;background:#F8FAF8;padding:24px;color:#263238;">
  <div style="max-width:640px;margin:0 auto;background:#fff;border-radius:16px;padding:28px;border:1px solid #e5ebe8;">
    <h1 style="color:#123D35;font-size:20px;margin:0 0 4px;">IBIUNATURE AQUA RESORT</h1>
    <p style="margin:0 0 4px;color:#18B8B0;font-size:12px;font-weight:bold;letter-spacing:0.04em;text-transform:uppercase;">Termo de Check-in Digital · v${CHECKIN_CONTRACT_VERSION}</p>
    <p style="margin:0 0 18px;font-size:12px;color:#666;">LOCADOR: ${escapeHtml(CHECKIN_LOCADOR.nome)} · CNPJ ${escapeHtml(CHECKIN_LOCADOR.documento)}</p>
    <h2 style="font-size:14px;color:#123D35;margin:0 0 8px;">LOCATÁRIO</h2>
    <ul style="padding-left:18px;margin:0 0 18px;font-size:13px;line-height:1.6;">
      <li><strong>Nome:</strong> ${escapeHtml(params.nome)}</li>
      <li><strong>E-mail:</strong> ${escapeHtml(params.email)}</li>
      <li><strong>Telefone:</strong> ${escapeHtml(params.telefone)}</li>
      <li><strong>Data/hora:</strong> ${escapeHtml(params.signedAtLocal)}</li>
      <li><strong>Registro (ISO):</strong> ${escapeHtml(params.signedAtIso)}</li>
    </ul>
    <h2 style="font-size:14px;color:#123D35;margin:0 0 8px;">ACOMPANHANTES</h2>
    ${acompanhantesHtml}
    <div style="background:#fff5f5;border:1px solid #f5c2c2;border-radius:12px;padding:14px 16px;margin:0 0 18px;">
      <p style="margin:0 0 6px;font-size:12px;font-weight:bold;color:#b42318;letter-spacing:0.04em;text-transform:uppercase;">Aviso crítico — piscina e crianças</p>
      <p style="margin:0;font-size:13px;line-height:1.55;color:#7a271a;">${escapeHtml(CHECKIN_POOL_CHILDREN_ALERT)}</p>
    </div>
    <h2 style="font-size:14px;color:#123D35;margin:0 0 8px;">Ciência das regras principais</h2>
    <ul style="padding-left:18px;margin:0 0 18px;font-size:13px;line-height:1.45;">${highlightsHtml}</ul>
    <h2 style="font-size:14px;color:#123D35;margin:0 0 8px;">Cláusulas</h2>
    ${clausesHtml}
    <p style="margin:18px 0 8px;font-size:13px;line-height:1.55;"><strong>Declaração:</strong> ${escapeHtml(CHECKIN_DECLARATION)}</p>
    ${signatureBlock}
    <p style="margin:22px 0 0;font-size:11px;color:#888;">Check-in digital Ibiunature Aqua — cópia ao hóspede e a contratos@ibiunature.com.br. Substitui o papel impresso na entrada.</p>
  </div>
</body>
</html>`;
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
