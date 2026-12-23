/** Regras rápidas da estadia — Ibiunature Aqua (tela /servicos/regras) */

export type RegraItem = {
  id: string;
  title: string;
  hint: string;
};

/** O que NÃO pode — foco na convivência e preservação do imóvel */
export const regrasNaoPode: RegraItem[] = [
  {
    id: "fumo-interno",
    title: "Não fumar dentro do apartamento",
    hint: "Se a limpeza constatar: multa de R$ 500 pela higienização",
  },
  {
    id: "som-alto",
    title: "Não usar som alto",
    hint: "Música só até 18h · depois disso, sem caixa de som perceptível fora",
  },
  {
    id: "quebrar",
    title: "Não quebrar nem danificar itens",
    hint: "Avarias e extravios são cobrados do responsável pela reserva",
  },
  {
    id: "sofa-sujo",
    title: "Não pular sujo no sofá",
    hint: "Evite areia, terra, comida e roupa molhada no sofá e nas camas",
  },
  {
    id: "pet-sofa",
    title: "Pets não podem subir no sofá",
    hint: "Nem nas camas · o tutor responde por danos, pelos e sujeira",
  },
  {
    id: "pet-sujar",
    title: "Não deixar o pet sujar o apartamento",
    hint: "Recolha dejetos, mantenha higiene · qualquer problema é responsabilidade do tutor",
  },
  {
    id: "festas",
    title: "Não fazer festas sem autorização",
    hint: "Eventos e confraternizações abertas são proibidos sem liberação",
  },
  {
    id: "criancas-piscina",
    title: "Não deixar crianças sozinhas na piscina",
    hint: "Pais/responsáveis: supervisão direta e contínua obrigatória",
  },
  {
    id: "bitucas",
    title: "Não jogar bitucas na área externa nem no lago",
    hint: "Fumar na varanda pode · bitucas devem ser descartadas corretamente",
  },
  {
    id: "piscina-horario",
    title: "Não usar a piscina após as 22h",
    hint: "Após esse horário fica fechada para limpeza e tratamento",
  },
  {
    id: "fogos",
    title: "Não soltar fogos ou rojões",
    hint: "Proibido em todo o empreendimento",
  },
  {
    id: "excesso",
    title: "Não ultrapassar a capacidade do apartamento",
    hint: "Hóspede excedente só com autorização · valor informado no dia",
  },
  {
    id: "lixo-janela",
    title: "Não jogar lixo pela janela ou varanda",
    hint: "Use os locais de descarte indicados",
  },
  {
    id: "checkout-atraso",
    title: "Não atrasar o check-out sem avisar",
    hint: "Saída em regra até 12h · atraso pode gerar cobrança",
  },
];

/** O que PODE — uso correto e permitido */
export const regrasPode: RegraItem[] = [
  {
    id: "pets",
    title: "Trazer pets de pequeno porte",
    hint: "Permitido · sem subir no sofá, sem sujar · tutor responsável por qualquer dano",
  },
  {
    id: "fumo-varanda",
    title: "Fumar na varanda",
    hint: "Permitido · sem jogar bitucas fora ou no lago de peixes",
  },
  {
    id: "churrasqueira",
    title: "Usar a churrasqueira do apartamento",
    hint: "É privativa da unidade · deixe limpa após o uso",
  },
  {
    id: "lazer",
    title: "Usar áreas de lazer do clube",
    hint: "Piscina, beach tennis, salão, pomar e demais espaços · com respeito",
  },
  {
    id: "selfmart",
    title: "Comprar no Selfmart pelo app",
    hint: "Produtos do mini mercado não estão inclusos na hospedagem",
  },
  {
    id: "wifi",
    title: "Usar o Wi-Fi ibiunature-visitantes",
    hint: "Rede livre · sem senha (autenticação em /wifi se pedir)",
  },
];
