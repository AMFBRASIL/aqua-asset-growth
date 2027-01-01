/** Termo rápido de check-in — baseado no Contrato de Locação por Temporada IBIUNATURE AQUA */

import { CHECKIN_CONTRACT_V23 } from "@/lib/checkin-contrato-v23";

export const CHECKIN_CONTRACT_VERSION = "2.4";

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

/** Conteúdo completo de uma versão do termo (destaques, avisos, cláusulas e declaração) */
export type CheckinContractContent = {
  version: string;
  highlights: string[];
  poolChildrenAlert: string;
  /** Avisos importantes exibidos em destaque (estado do imóvel, comodidades, equipamentos etc.) */
  notices: { id: string; title: string; body: string }[];
  clauses: CheckinClause[];
  declaration: string;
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
  "Apartamento entregue limpo, higienizado e em perfeito estado de conservação — confira na entrada",
  "Divergências e problemas devem ser comunicados na entrada ou durante a estadia aos caseiros do empreendimento",
  "A locação é do APARTAMENTO: piscina, quadras e demais áreas de lazer são comodidades",
  "Piscina e áreas de lazer podem passar por manutenção, limpeza de emergência ou interdição a qualquer momento, sem aviso prévio e sem gerar direito a reclamação, desconto ou reembolso",
  "Ninguém está autorizado a mexer em bombas, aquecedores, quadros elétricos ou qualquer equipamento do empreendimento",
  "Churrasqueira do apartamento: privativa · Áreas externas e de lazer: compartilhadas",
  "Danos e avarias: responsabilidade de quem os causar",
  "Proibido fumar dentro do apartamento — se constatado na limpeza: multa de R$ 500,00 pela higienização",
  "Fumar na varanda é permitido, desde que NÃO se joguem bitucas na área externa nem no lago de peixes",
  "Pets de pequeno porte: permitidos · NÃO podem subir no sofá · não sujar o apartamento · tutor responsável por qualquer dano ou problema",
  "Enxoval, louças e utensílios retirados, perdidos ou danificados serão cobrados",
  "Saída antecipada ou dias não utilizados não geram reembolso",
  "Regras do IBIUNATURE AQUA RESORT: cumprimento obrigatório",
];

/** Aviso crítico exibido em destaque na tela de check-in */
export const CHECKIN_POOL_CHILDREN_ALERT =
  "Responsabilidade na piscina: crianças e adolescentes só podem permanecer na piscina e áreas aquáticas sob supervisão direta e contínua dos pais ou responsáveis legais. É proibido deixar menores desacompanhados. O IBIUNATURE AQUA RESORT não oferece monitoria infantil. Acidentes decorrentes de falta de supervisão são de responsabilidade exclusiva dos pais/responsáveis.";

/** Avisos importantes exibidos em destaque na tela de check-in e no documento */
export const checkinNotices: CheckinContractContent["notices"] = [
  {
    id: "estado-imovel",
    title: "Estado do apartamento na entrada",
    body: "Ao assinar este check-in, o hóspede declara que recebeu o apartamento limpo, higienizado, mobiliado e em perfeito estado de conservação e funcionamento, com móveis, eletrodomésticos, utensílios e enxoval em ordem. Qualquer divergência (item faltante, danificado ou com defeito, sujeira, cheiro ou necessidade de reparo) deve ser comunicada aos caseiros do empreendimento no momento da entrada, com registro (foto e mensagem). O que não for comunicado na entrada será considerado recebido em perfeito estado.",
  },
  {
    id: "comunicacao-problemas",
    title: "Problemas devem ser comunicados aos caseiros",
    body: "Qualquer problema durante a estadia — defeitos, vazamentos, falta de água quente, energia, internet, ruídos, questões de limpeza ou de convivência — deve ser comunicado imediatamente aos caseiros do empreendimento, para que haja tempo hábil de verificar e resolver. Problemas não comunicados durante a estadia não poderão ser alegados depois como motivo de reclamação, desconto ou reembolso.",
  },
  {
    id: "apartamento-comodidades",
    title: "Você está alugando o APARTAMENTO",
    body: "O objeto da locação é o APARTAMENTO. A piscina, as quadras, o salão de jogos, o fireplace, o pomar, o lago, os jardins, o estacionamento e as demais áreas do empreendimento são comodidades oferecidas, e não parte do imóvel locado. Essas comodidades podem ser fechadas, interditadas ou passar por manutenção, limpeza de emergência, tratamento da água, reparos, obras ou qualquer outra intervenção a qualquer momento, sem aviso prévio e sem necessidade de autorização de hóspedes. Essas situações não geram direito a reclamação, desconto, abatimento ou reembolso, desde que o apartamento permaneça disponível para uso.",
  },
  {
    id: "equipamentos-proibidos",
    title: "Não mexa em bombas e equipamentos",
    body: "Nenhum hóspede, acompanhante ou visitante está autorizado a mexer, ligar, desligar, regular ou manusear bombas, filtros, aquecedores, quadros elétricos, registros, sistemas de gás, portões, câmeras ou qualquer outro equipamento ou instalação do empreendimento. Em caso de falha, avise os caseiros. Danos causados por manuseio indevido serão cobrados do responsável pela reserva.",
  },
];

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
    body: `LOCADOR: ${CHECKIN_LOCADOR.nome}, CNPJ ${CHECKIN_LOCADOR.documento}, e-mail ${CHECKIN_LOCADOR.email}. LOCATÁRIO: o hóspede identificado neste formulário (nome, e-mail e telefone). Objeto: locação por temporada de apartamento no IBIUNATURE AQUA RESORT (Ibiúna/SP), para hospedagem temporária do LOCATÁRIO e pessoas cadastradas, respeitado o limite de ocupação. O objeto da locação é exclusivamente o APARTAMENTO, que é privativo. Áreas externas e de lazer (piscina, quadras, salão de jogos, fireplace, pomar, lago, jardins, estacionamento e demais espaços) são comodidades compartilhadas, disponibilizadas conforme as regras do empreendimento e sujeitas a manutenção e interdição. A locação não constitui residência permanente nem direito de permanência após o período contratado.`,
  },
  {
    id: "horarios",
    title: "2. Check-in, check-out e permanência",
    body: "O horário de saída (check-out) deve ser rigorosamente respeitado — em regra até as 12h00 — para limpeza, vistoria e preparação da unidade. Prorrogação só com autorização expressa do LOCADOR, sujeita a disponibilidade e cobrança adicional. Permanência não autorizada após o horário poderá gerar cobrança proporcional ou de nova diária, sem prejuízo de perdas e danos. A saída antecipada, a chegada tardia ou os dias não utilizados não geram direito a reembolso, desconto ou compensação em diárias, salvo acordo expresso do LOCADOR.",
  },
  {
    id: "ocupacao-visitantes",
    title: "3. Capacidade, hóspedes e visitantes",
    body: "A capacidade máxima da unidade (adultos + crianças) deve ser respeitada. Pessoas além do limite sem autorização do LOCADOR não são permitidas. Hóspedes excedentes ou não informados que pernoitem poderão gerar cobrança adicional por pessoa/dia — o valor será analisado e informado pelos proprietários no dia, pois varia conforme a temporada e a disponibilidade —, além da retirada imediata quando ultrapassada a capacidade ou houver risco. Visitantes seguem as normas de identificação do resort; não têm autorização automática para pernoitar. É proibido usar visitantes para festa, evento ou reunião incompatível com a reserva. O LOCATÁRIO responde por todos os atos, danos e infrações de acompanhantes, visitantes e demais pessoas vinculadas à reserva.",
  },
  {
    id: "estado-apartamento",
    title: "4. Estado do apartamento na entrada",
    body: "O LOCATÁRIO declara que vistoriou o apartamento na entrada e o recebeu limpo, higienizado, mobiliado e em perfeito estado de conservação, segurança e funcionamento, com móveis, eletrodomésticos, utensílios, louças, enxoval, chaves e instalações em ordem e funcionando. Itens faltantes, danificados, com defeito, sujeira, odores ou qualquer necessidade de reparo devem ser comunicados aos caseiros do empreendimento no momento da entrada, com registro por foto e mensagem. Não havendo comunicação na entrada, presume-se que o apartamento e todos os seus itens foram recebidos em perfeito estado, e qualquer dano, falta, quebra, mancha ou sujeira extraordinária constatada na saída será atribuída ao período da estadia e cobrada do LOCATÁRIO. Esta declaração visa evitar reclamações posteriores sobre condições anteriores à entrada.",
  },
  {
    id: "comunicacao-problemas",
    title: "5. Comunicação de problemas aos caseiros",
    body: "Todo e qualquer problema, defeito, ocorrência ou necessidade durante a estadia deve ser comunicado imediatamente aos caseiros do empreendimento, que são o canal oficial de atendimento no local. A comunicação tempestiva permite a verificação e o reparo. Problemas que não foram comunicados aos caseiros durante a estadia, ou que o LOCATÁRIO deixou de permitir que fossem verificados ou reparados, não poderão ser alegados posteriormente como motivo de reclamação, desconto, abatimento, reembolso ou indenização. O LOCATÁRIO deve permitir o acesso da equipe para manutenção, reparos e vistorias quando necessário.",
  },
  {
    id: "inventario-danos",
    title: "6. Inventário, vistoria, chave e avarias",
    body: "O apartamento é entregue com móveis, equipamentos e utensílios em funcionamento (TV, eletrodomésticos, sofá, mesa/cadeiras, geladeira, louças, chave, cafeteira, camas etc., conforme unidade). Divergências ou defeitos devem ser comunicados na entrada ou assim que constatados. Poderá haver vistoria fotográfica/vídeo antes e após a estadia, com finalidade patrimonial. O LOCATÁRIO responde por danos causados por si, familiares, acompanhantes, visitantes, crianças ou animais — reparação ou reposição mediante comprovação, pelo valor de conserto ou de item novo equivalente; desgaste natural não é dano. Enxoval (roupas de cama, toalhas, panos), louças, talheres, utensílios e controles remotos retirados, perdidos, manchados de forma irreversível ou danificados serão cobrados. Entrega-se 1 chave (ou controle/senha de acesso); cópias sem autorização são proibidas; perda pode gerar cobrança de reposição da chave, controle ou fechadura.",
  },
  {
    id: "som-festas",
    title: "7. Som, música e festas",
    body: "Músicas e equipamentos de som somente até as 18h00, em volume razoável. Após as 18h00 é proibido uso de caixas de som, aparelhos de música ou equipamento sonoro em volume perceptível fora da unidade (apartamento, varandas e áreas comuns). Conversas normais nas áreas comuns são permitidas sem gritaria ou algazarra. Festas, eventos, confraternizações abertas ou reuniões com pessoas não cadastradas são proibidas sem autorização prévia e expressa. A churrasqueira da unidade é privativa; espaço coletivo depende de disponibilidade/reserva.",
  },
  {
    id: "lazer-piscina",
    title: "8. Áreas de lazer e piscina",
    body: "A hospedagem dá acesso às áreas compartilhadas do resort (piscina aquecida, beach tennis, salão de jogos, mini mercado, pomar, fireplace, jardins, lago, estacionamento e demais espaços), observadas as regras de cada local. Essas áreas são comodidades, e não parte do apartamento locado. Em regra, áreas comuns podem ser usadas 24h de forma silenciosa e segura. EXCEÇÃO — PISCINA: funcionamento somente até as 22h00; após esse horário fica fechada para limpeza/manutenção — uso proibido no fechamento. Mini mercado: produtos não incluídos na hospedagem; pagar o que retirar.",
  },
  {
    id: "manutencao-comodidades",
    title: "9. Manutenção e interdição das comodidades",
    body: "A piscina, o sistema de aquecimento, as quadras, o salão de jogos, o fireplace e as demais áreas de lazer e espaços comuns podem, a qualquer momento e sem aviso prévio, passar por manutenção preventiva ou corretiva, limpeza de rotina ou de emergência, tratamento e troca de água, reparos, obras, dedetização, podas ou qualquer outra intervenção necessária, bem como ficar indisponíveis por condições climáticas, falta de energia ou de água, normas sanitárias ou determinação de autoridades. Essas intervenções independem de autorização ou concordância dos hóspedes. A indisponibilidade temporária de comodidades não caracteriza descumprimento da locação e não gera direito a reclamação, desconto, abatimento, reembolso ou indenização, desde que o apartamento permaneça em condições de uso. É proibido usar áreas interditadas ou desrespeitar avisos de fechamento.",
  },
  {
    id: "pais-piscina",
    title: "10. Responsabilidade dos pais — piscina e áreas aquáticas (regra crítica)",
    body: "Crianças e adolescentes nas áreas de piscina e lazer aquático são de responsabilidade EXCLUSIVA e INTEGRAL dos pais ou responsáveis legais. A supervisão deve ser DIRETA e CONTÍNUA — o responsável deve permanecer junto à criança, atento e em condições de intervir imediatamente. É EXPRESSAMENTE PROIBIDO deixar menores desacompanhados na piscina, na borda, em decks ou áreas molhadas. O IBIUNATURE AQUA RESORT NÃO oferece serviço de monitoria infantil nem assume a guarda ou vigilância de menores. Acidentes, afogamentos, lesões ou quaisquer danos decorrentes de falta ou falha de supervisão são de responsabilidade exclusiva dos pais/responsáveis, que declaram estar cientes dos riscos inerentes ao uso de piscinas. Cumprir placas de segurança e orientações da administração.",
  },
  {
    id: "criancas-animais",
    title: "11. Crianças em demais áreas e animais",
    body: "Além da piscina, crianças e adolescentes não podem permanecer desacompanhadas em quadra, fireplace, lago, estacionamento, varandas, escadas, jardins, áreas externas e demais locais de risco. Pets de pequeno porte são permitidos, desde que sob responsabilidade integral do tutor: é PROIBIDO o animal subir no sofá ou nas camas; é PROIBIDO sujar o apartamento (dejetos, pelos excessivos, odores, marcas). O tutor deve recolher dejetos, evitar latidos excessivos, impedir danos e manter higiene. Qualquer dano, sujeira extraordinária, higienização especial ou problema causado pelo pet será cobrado do responsável pela reserva. Animais não informados na reserva podem não ser autorizados.",
  },
  {
    id: "espacos-naturais",
    title: "12. Fireplace, pomar, jardins, lago e estacionamento",
    body: "Fireplace: uso responsável; proibido lançar plásticos, lixo ou materiais inadequados; crianças acompanhadas. Pomar/jardins/lago: preservar; proibido danificar plantas, jogar lixo, bitucas de cigarro ou quaisquer objetos no lago; frutas do pomar só de forma moderada. Estacionamento: apenas locais indicados; não bloquear acessos/portões/vagas; veículos fechados, sem objetos de valor expostos. O LOCADOR não se responsabiliza por furto, roubo ou danos a veículos e objetos deixados no estacionamento ou nas áreas comuns.",
  },
  {
    id: "equipamentos",
    title: "13. Equipamentos e instalações — manuseio proibido",
    body: "É expressamente proibido a qualquer hóspede, acompanhante ou visitante mexer, ligar, desligar, regular, abrir ou manusear bombas, filtros, aquecedores, boiler, quadros e disjuntores elétricos, registros, caixas d'água, sistemas de gás, portões automáticos, câmeras, equipamentos da piscina ou qualquer outro equipamento, máquina ou instalação técnica do empreendimento, bem como acessar casas de máquinas e áreas técnicas. Qualquer falha ou necessidade deve ser comunicada aos caseiros. O descumprimento, além de risco à segurança, obriga o responsável pela reserva a arcar com os danos, reparos e prejuízos causados, e pode ensejar o encerramento antecipado da estadia.",
  },
  {
    id: "fumo",
    title: "14. Fumo — apartamento e varanda",
    body: "É PROIBIDO fumar dentro do apartamento (ambientes internos). Caso a equipe de limpeza constate odor, resíduos ou indícios de fumo no interior da unidade, será cobrada multa de R$ 500,00 (quinhentos reais) destinada à higienização extraordinária, sem prejuízo de outras cobranças se houver danos. Fumar na varanda é permitido, desde que o LOCATÁRIO e acompanhantes NÃO joguem bitucas de cigarro (nem filtros, cinzas ou embalagens) na área externa do empreendimento e, em hipótese alguma, no lago de peixes. Bitucas devem ser apagadas e descartadas em local adequado. O descumprimento poderá gerar cobrança adicional e medidas cabíveis.",
  },
  {
    id: "proibicoes",
    title: "15. Demais proibições",
    body: "É proibido: festas sem autorização; som após 18h em desacordo com este termo; fogos/rojões; atividades ou drogas ilícitas; retirar móveis/equipamentos; alterações elétricas/hidráulicas/estruturais; acessar áreas técnicas; manusear equipamentos do empreendimento; danificar patrimônio; jogar lixo por janelas/varandas; acender fogo fora dos locais autorizados; usar velas, incensos ou similares que possam causar incêndio ou odor impregnado; pendurar objetos nas estruturas; perturbar hóspedes; ultrapassar ocupação autorizada; ceder/sublocar/transferir a unidade; uso comercial sem autorização; qualquer conduta que comprometa segurança ou tranquilidade.",
  },
  {
    id: "limpeza-despesas",
    title: "16. Limpeza, despesas, serviços e objetos pessoais",
    body: "Sujeira extraordinária, manchas ou serviço além da limpeza normal de troca poderão ser cobrados mediante comprovação — inclusive a multa de R$ 500,00 por fumo no interior do apartamento, quando constatado. Lixo deve ser acondicionado nos locais indicados. O valor da reserva inclui consumo normal de água, energia, gás, condomínio e internet quando disponibilizados; não inclui mini mercado, serviços extras, danos ou multas. Internet, TV, aquecimento da piscina e demais serviços são comodidades; interrupções ou oscilações causadas por fatores externos (provedores, concessionárias, clima, manutenção programada ou emergencial) não geram direito a desconto ou reembolso e serão tratadas conforme a situação. Falhas de energia ou de internet causadas por uso inadequado (sobrecarga, equipamentos de alta potência não autorizados) são de responsabilidade do LOCATÁRIO. O LOCATÁRIO deve conferir seus pertences na saída; objetos deixados no apartamento poderão ser descartados após 30 dias, e a devolução ou envio de objetos esquecidos pode gerar custo ao LOCATÁRIO. O LOCADOR não se responsabiliza por objetos de valor, dinheiro, documentos ou eletrônicos deixados no apartamento ou nas áreas comuns.",
  },
  {
    id: "obrigacoes-descumprimento",
    title: "17. Obrigações e descumprimento",
    body: "O LOCATÁRIO deve usar o imóvel conforme a finalidade, conservar bens, comunicar ocorrências aos caseiros, respeitar horários e demais hóspedes, informar as regras aos acompanhantes, devolver a unidade em condições compatíveis (salvo desgaste natural) e cumprir as normas do resort (placas, avisos e orientações). Infrações graves ou reiteradas — som após 18h, festas, excesso de hóspedes, danos, fumo no interior, bitucas na área externa/lago, agressões, acesso a áreas restritas ou técnicas, manuseio de equipamentos, uso da piscina fora do horário ou interditada, menores desacompanhados na piscina ou atos ilícitos — podem gerar advertência, interrupção da conduta e, quando justificável, encerramento antecipado da estadia sem devolução de valores, além de cobrança de danos/despesas/multas comprovadas.",
  },
  {
    id: "integracao-foro",
    title: "18. Comunicações, legislação e assinatura digital",
    body: "Condições negociadas por WhatsApp, e-mail ou meios eletrônicos integram a relação quando demonstrável o acordo. Normas internas do resort complementam este termo nas áreas comuns. Natureza: locação por temporada (Lei nº 8.245/1991 quando pertinente) e legislação brasileira. Foro conforme legislação aplicável. A assinatura digital neste formulário (nome, e-mail, telefone, data/hora e traço manuscrito), com cópia ao hóspede e a contratos@ibiunature.com.br, constitui aceite inequívoco deste termo de check-in, inclusive da declaração sobre o estado do apartamento e das condições das comodidades, em substituição ao papel impresso na entrada. Os registros eletrônicos do check-in (dados, data e hora, assinatura e fotos) poderão ser utilizados como prova.",
  },
];

export const CHECKIN_DECLARATION =
  "Declaro que li o presente termo de check-in (versão condensada das regras do Contrato de Locação por Temporada do IBIUNATURE AQUA RESORT), recebi as informações necessárias sobre a hospedagem e as normas de utilização, compreendi e aceito suas condições. Declaro ainda que recebi o apartamento limpo e em perfeito estado de conservação, que estou ciente de que estou alugando o apartamento e de que as áreas de lazer são comodidades sujeitas a manutenção a qualquer momento, e assumo responsabilidade pela minha estadia e pelos ocupantes vinculados a esta reserva.";

const CHECKIN_CONTRACT_V24: CheckinContractContent = {
  version: CHECKIN_CONTRACT_VERSION,
  highlights: checkinHighlights,
  poolChildrenAlert: CHECKIN_POOL_CHILDREN_ALERT,
  notices: checkinNotices,
  clauses: checkinClauses,
  declaration: CHECKIN_DECLARATION,
};

/** Versões anteriores, mantidas para reimprimir check-ins já assinados */
const LEGACY_CONTRACTS: Record<string, CheckinContractContent> = {
  "2.3": CHECKIN_CONTRACT_V23,
};

/**
 * Conteúdo do termo pela versão assinada. Versões desconhecidas (anteriores ao
 * registro de versão) caem na versão vigente, e o documento informa isso.
 */
export function getCheckinContract(version: string | null | undefined): {
  content: CheckinContractContent;
  exact: boolean;
} {
  if (version === CHECKIN_CONTRACT_VERSION) return { content: CHECKIN_CONTRACT_V24, exact: true };
  const legacy = version ? LEGACY_CONTRACTS[version] : undefined;
  if (legacy) return { content: legacy, exact: true };
  return { content: CHECKIN_CONTRACT_V24, exact: false };
}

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
    "AVISOS IMPORTANTES",
    ...checkinNotices.flatMap((n) => [`${n.title}: ${n.body}`]),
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

  const noticesHtml = checkinNotices
    .map(
      (n) =>
        `<div style="background:#fff8ec;border:1px solid #f0d9a8;border-radius:12px;padding:14px 16px;margin:0 0 12px;">
           <p style="margin:0 0 6px;font-size:12px;font-weight:bold;color:#8a5a00;letter-spacing:0.04em;text-transform:uppercase;">${escapeHtml(n.title)}</p>
           <p style="margin:0;font-size:13px;line-height:1.55;color:#5c4310;">${escapeHtml(n.body)}</p>
         </div>`
    )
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
    <h2 style="font-size:14px;color:#123D35;margin:0 0 8px;">Avisos importantes</h2>
    ${noticesHtml}
    <h2 style="color:#123D35;margin:18px 0 8px;font-size:14px;">Ciência das regras principais</h2>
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
