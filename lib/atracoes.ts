/**
 * Atrações próximas ao Ibiunature Aqua (Ibiúna e região).
 * Distâncias aproximadas de carro a partir do Aqua (Paruru).
 */

export type Atracao = {
  id: string;
  name: string;
  summary: string;
  tags: string[];
  /** Destino para Google Maps (endereço ou nome do local) */
  mapsQuery: string;
  /** Distância rodoviária aproximada a partir do Aqua */
  distanceKm: number;
  /** Tempo estimado de carro (minutos) */
  driveMinutes: number;
  /** Dica prática (horário, reserva, etc.) */
  tip?: string;
};

export type AtracaoRegiao = {
  id: string;
  title: string;
  subtitle: string;
  /** Resumo da faixa de distância da região */
  driveHint: string;
  items: Atracao[];
};

/** Origem das rotas — mesmo endereço da página /localizacao */
export const AQUA_ADDRESS =
  "R. Eliseu José Pereira, 248 - Paruru, Ibiúna - SP, 18150-000";
export const AQUA_COORDS = { lat: -23.6566, lng: -47.2226 } as const;

export const ATRACOES_INTRO =
  "Roteiros perto do Ibiunature Aqua: represa, vinhedos, natureza e gastronomia em Ibiúna, São Roque e Piedade — com distância e rota no mapa.";

export const ATRACOES_DISCLAIMER =
  "Distâncias e tempos são aproximados a partir do Ibiunature Aqua (Paruru). Trânsito e acesso (terra/asfalto) podem alterar o trajeto. Confirme horários no local antes de sair.";

export function atracaoDirectionsUrl(mapsQuery: string) {
  const params = new URLSearchParams({
    api: "1",
    origin: `${AQUA_COORDS.lat},${AQUA_COORDS.lng}`,
    destination: mapsQuery,
    travelmode: "driving",
  });
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

/** Embed de rota (sem API key) — origem Aqua → atração */
export function atracaoEmbedUrl(mapsQuery: string) {
  const saddr = `${AQUA_COORDS.lat},${AQUA_COORDS.lng}`;
  return `https://maps.google.com/maps?saddr=${encodeURIComponent(saddr)}&daddr=${encodeURIComponent(mapsQuery)}&hl=pt-BR&z=11&output=embed`;
}

export function formatAtracaoDistance(item: Pick<Atracao, "distanceKm" | "driveMinutes">) {
  return `~${item.distanceKm} km · ~${item.driveMinutes} min`;
}

export const atracoesRegioes: AtracaoRegiao[] = [
  {
    id: "represa",
    title: "Represa",
    subtitle: "Itupararanga — água, sol e esportes náuticos",
    driveHint: "De ~8 a ~40 km do Aqua",
    items: [
      {
        id: "itupararanga",
        name: "Represa de Itupararanga",
        summary:
          "O cartão-postal da região: espelho d’água cercado de Mata Atlântica, ideal para contemplar o pôr do sol, fotos e dias sem pressa à beira da água.",
        tags: ["Natureza", "Pôr do sol", "Paisagem"],
        mapsQuery: "Represa de Itupararanga, Ibiúna - SP",
        distanceKm: 8,
        driveMinutes: 15,
      },
      {
        id: "pier-sao-francisco",
        name: "Píer São Francisco",
        summary:
          "Lazer na margem da represa (Piedade): caiaque, stand-up, pedalinho, aulas de remo e vela, camping e lanchonete com vista para a água.",
        tags: ["Caiaque", "Stand-up", "Família"],
        tip: "Em geral aberto aos fins de semana · pet-friendly com guia · último trecho pode ser de terra",
        mapsQuery: "Píer São Francisco, Represa Itupararanga, Piedade - SP",
        distanceKm: 40,
        driveMinutes: 55,
      },
      {
        id: "wakeboard",
        name: "Wakeboard e wakesurf",
        summary:
          "A Marina dos Veleiros de Ibiúna, na Itupararanga, é referência em wakeboard e wakesurf — esportes aquáticos e clima náutico bem perto do resort.",
        tags: ["Esporte", "Aventura", "Represa"],
        tip: "Consulte aulas e disponibilidade com as escolas / marina locais",
        mapsQuery: "Associação Veleiros de Ibiúna, Rod. Bunjiro Nakao, Ibiúna - SP",
        distanceKm: 18,
        driveMinutes: 25,
      },
    ],
  },
  {
    id: "sao-roque",
    title: "São Roque",
    subtitle: "Rota do Vinho, vinícolas e mesas imperdíveis",
    driveHint: "De ~25 a ~35 km · ~30–45 min",
    items: [
      {
        id: "rota-do-vinho",
        name: "Roteiro do Vinho",
        summary:
          "Circuito gratuito de ~10 km (Estrada do Vinho e adjacentes) com vinícolas, adegas, lojas artesanais e restaurantes — o passeio clássico da “Terra do Vinho”.",
        tags: ["Enoturismo", "Carro / bike", "Fim de semana"],
        mapsQuery: "Estrada do Vinho, São Roque - SP",
        distanceKm: 28,
        driveMinutes: 35,
      },
      {
        id: "vinicola-goes",
        name: "Vinícola Góes",
        summary:
          "Uma das mais tradicionais (desde 1938): vinhedos, degustações, wine bar e o restaurante Vale do Vinho — grelhados, peixes, massas e pizza às sextas e sábados à noite.",
        tags: ["Degustação", "Restaurante", "História"],
        tip: "Estrada do Vinho, 9111 · Canguera",
        mapsQuery: "Vinícola Góes, Estrada do Vinho 9111, São Roque - SP",
        distanceKm: 32,
        driveMinutes: 40,
      },
      {
        id: "alma-galiza",
        name: "Vinícola Alma Galiza",
        summary:
          "Na Fazenda Bagadá, acima de 1.000 m: tour pelos vinhedos, degustação guiada e almoço espanhol (tapas e paella) com vista para os vales.",
        tags: ["Vinhos finos", "Paella", "Vista"],
        tip: "Vinícola qua–dom · restaurante qui–dom",
        mapsQuery: "Vinícola Alma Galiza, Estrada do Pessegueiro 1351, São Roque - SP",
        distanceKm: 30,
        driveMinutes: 40,
      },
      {
        id: "villa-don-patto",
        name: "Villa Don Patto",
        summary:
          "Complexo gastronômico na rota: Don Patto (português / bacalhau), La Pasta (italiano), café, sorveteria e piquenique entre as parreiras.",
        tags: ["Português", "Italiano", "Família"],
        mapsQuery: "Villa Don Patto, Estrada do Vinho, São Roque - SP",
        distanceKm: 26,
        driveMinutes: 32,
      },
      {
        id: "casa-araucaria",
        name: "Casa Araucária",
        summary:
          "No parque da Góes: parrilla (carnes e frutos do mar na brasa) e fondue — mesa de campo para quem viaja por gastronomia.",
        tags: ["Parrilla", "Fondue", "Jantar"],
        tip: "Funcionamento reduzido · reserve com antecedência",
        mapsQuery: "Casa Araucária, Vinícola Góes, São Roque - SP",
        distanceKm: 32,
        driveMinutes: 40,
      },
      {
        id: "quinta-olivardo",
        name: "Quinta do Olivardo",
        summary:
          "Cozinha inspirada na Ilha da Madeira: espetada, bacalhau, sardinhas na brasa e doces portugueses em espaço amplo e verde na Estrada do Vinho.",
        tags: ["Madeirense", "Bacalhau", "Doces"],
        mapsQuery: "Quinta do Olivardo, Estrada do Vinho, São Roque - SP",
        distanceKm: 27,
        driveMinutes: 35,
      },
    ],
  },
  {
    id: "piedade",
    title: "Piedade",
    subtitle: "Natureza, cultura oriental e trilhas",
    driveHint: "De ~25 a ~35 km · ~30–45 min",
    items: [
      {
        id: "pedra-elefante",
        name: "Pedra do Elefante",
        summary:
          "Monumento natural famoso da cidade — formação rochosa que lembra um elefante, ótima para fotos e um passeio curto em meio ao verde.",
        tags: ["Foto", "Natureza", "Curto"],
        mapsQuery: "Pedra do Elefante, Piedade - SP",
        distanceKm: 30,
        driveMinutes: 40,
      },
      {
        id: "jardim-oriental",
        name: "Jardim Oriental e Torii",
        summary:
          "Perto do Clube Kai-Kan: jardim, portal torii e atmosfera japonesa — combina bem com a tradição da imigração na região.",
        tags: ["Cultura", "Japão", "Passeio"],
        mapsQuery: "Jardim Oriental Torii, Clube Kai-Kan, Piedade - SP",
        distanceKm: 30,
        driveMinutes: 40,
      },
      {
        id: "cerejeiras",
        name: "Avenida das Cerejeiras",
        summary:
          "Cerejeiras do Japão colorindo a marginal — em junho/julho a floração e a Festa das Cerejeiras atraem visitantes com comida típica e artesanato.",
        tags: ["Floração", "Festa", "Sazonal"],
        tip: "Melhor época: inverno (jun–jul)",
        mapsQuery: "Avenida das Cerejeiras, Piedade - SP",
        distanceKm: 28,
        driveMinutes: 35,
      },
      {
        id: "cachoeiras-piedade",
        name: "Cachoeiras e Mata Atlântica",
        summary:
          "Cachoeira do Jurupará, Cachoeira do Padre e trechos de mata — ótimo para quem quer água fresca, trilha leve e ciclismo de estrada de terra.",
        tags: ["Cachoeira", "Trilha", "Bike"],
        mapsQuery: "Cachoeira do Jurupará, Piedade - SP",
        distanceKm: 32,
        driveMinutes: 45,
      },
    ],
  },
  {
    id: "ibiuna",
    title: "Ibiúna",
    subtitle: "História, mirantes e parque estadual",
    driveHint: "De ~12 a ~45 km do Aqua",
    items: [
      {
        id: "parque-jurupara",
        name: "Parque Estadual do Jurupará",
        summary:
          "Mais de 26 mil hectares de Mata Atlântica entre Ibiúna e Piedade: trilhas, ciclismo e cachoeiras (ex.: Rio Bonito). Unidade de conservação com visita agendada.",
        tags: ["Trilha", "Cachoeira", "Bike"],
        tip: "Qua–dom · agende ingresso com antecedência",
        mapsQuery: "Parque Estadual do Jurupará, Estrada Cachoeira do França, Ibiúna - SP",
        distanceKm: 45,
        driveMinutes: 60,
      },
      {
        id: "mirante-figueira",
        name: "Mirante da Figueira",
        summary:
          "Vista ampla da serra e do vale — parada rápida para respirar o ar da serra e registrar a paisagem de Ibiúna.",
        tags: ["Mirante", "Foto", "Curto"],
        mapsQuery: "Mirante da Figueira, Ibiúna - SP",
        distanceKm: 16,
        driveMinutes: 25,
      },
      {
        id: "capelinha",
        name: "Capelinha do Bom Jesus da Prisão",
        summary:
          "Marco histórico e de fé da cidade — pequena, simbólica e ligada à identidade local. Visita rápida no roteiro urbano.",
        tags: ["História", "Fé", "Centro"],
        mapsQuery: "Capelinha do Bom Jesus da Prisão, Ibiúna - SP",
        distanceKm: 14,
        driveMinutes: 20,
      },
      {
        id: "templo-nippakuji",
        name: "Templo Budista Jodoshu Nippakuji",
        summary:
          "Refúgio de tranquilidade na serra, com Jardim Memorial em homenagem à imigração japonesa — silêncio, natureza e cultura.",
        tags: ["Cultura", "Jardim", "Paz"],
        tip: "Estrada do Murundu, km 17 · ter–dom",
        mapsQuery: "Templo Budista Jodoshu Nippakuji, Estrada do Murundu, Ibiúna - SP",
        distanceKm: 22,
        driveMinutes: 30,
      },
      {
        id: "sitio-chibana",
        name: "Sítio Chibana",
        summary:
          "Experiência rural e cultural japonesa (quando aberto à visitação): contato com a tradição agrícola e o clima de sítio que marcam Ibiúna.",
        tags: ["Rural", "Cultura", "Família"],
        tip: "Confirme dias de visitação antes de ir",
        mapsQuery: "Sítio Chibana, Ibiúna - SP",
        distanceKm: 20,
        driveMinutes: 30,
      },
      {
        id: "golf-ibiuna",
        name: "Ibiúna Golf Club",
        summary:
          "Campo de golfe em meio ao verde da serra — opção de lazer para quem quer um dia diferente sem longe do Aqua.",
        tags: ["Golfe", "Lazer", "Verde"],
        mapsQuery: "Ibiúna Golf Club, Ibiúna - SP",
        distanceKm: 12,
        driveMinutes: 18,
      },
    ],
  },
];

export function atracaoRegiaoById(id: string) {
  return atracoesRegioes.find((r) => r.id === id);
}
