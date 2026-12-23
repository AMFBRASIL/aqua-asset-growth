/**
 * Conteúdo editorial da página de site /atracoes-ibiuna
 * (layout marketing — separado do concierge /atracoes)
 */

import {
  atracoesRegioes,
  formatAtracaoDistance,
  atracaoDirectionsUrl,
  type Atracao,
  type AtracaoRegiao,
} from "@/lib/atracoes";

export type AtracaoSiteItem = Atracao & {
  image: string;
  imageAlt: string;
};

export type AtracaoSiteRegiao = Omit<AtracaoRegiao, "items"> & {
  image: string;
  imageAlt: string;
  lead: string;
  items: AtracaoSiteItem[];
};

const imagesById: Record<string, { image: string; imageAlt: string }> = {
  itupararanga: {
    image: "/assets/atracoes/represa.jpg",
    imageAlt: "Espelho d’água cercado de montanhas — clima da Represa de Itupararanga",
  },
  "pier-sao-francisco": {
    image: "/assets/atracoes/esporte-agua.jpg",
    imageAlt: "Esportes e lazer na água — experiência à beira da represa",
  },
  wakeboard: {
    image: "/assets/atracoes/esporte-agua.jpg",
    imageAlt: "Wakeboard e esportes náuticos na região de Ibiúna",
  },
  "rota-do-vinho": {
    image: "/assets/atracoes/vinicola.jpg",
    imageAlt: "Vinhedos na Rota do Vinho de São Roque",
  },
  "vinicola-goes": {
    image: "/assets/atracoes/vinho-mesa.jpg",
    imageAlt: "Taças de vinho e experiência em vinícola",
  },
  "alma-galiza": {
    image: "/assets/atracoes/vinicola.jpg",
    imageAlt: "Vinhedos e paisagem de serra em São Roque",
  },
  "villa-don-patto": {
    image: "/assets/atracoes/restaurante-campo.jpg",
    imageAlt: "Mesa de restaurante em clima de campo",
  },
  "casa-araucaria": {
    image: "/assets/atracoes/restaurante-campo.jpg",
    imageAlt: "Gastronomia de campo na Rota do Vinho",
  },
  "quinta-olivardo": {
    image: "/assets/atracoes/vinho-mesa.jpg",
    imageAlt: "Vinho e mesa portuguesa na Estrada do Vinho",
  },
  "pedra-elefante": {
    image: "/assets/atracoes/mirante.jpg",
    imageAlt: "Formação natural e paisagem de serra em Piedade",
  },
  "jardim-oriental": {
    image: "/assets/atracoes/jardim-oriental.jpg",
    imageAlt: "Jardim oriental e atmosfera japonesa",
  },
  cerejeiras: {
    image: "/assets/atracoes/cerejeiras.jpg",
    imageAlt: "Cerejeiras em flor — tradição da região",
  },
  "cachoeiras-piedade": {
    image: "/assets/atracoes/cachoeira.jpg",
    imageAlt: "Cachoeira em meio à Mata Atlântica",
  },
  "parque-jurupara": {
    image: "/assets/atracoes/trilha.jpg",
    imageAlt: "Trilha e floresta no Parque Estadual do Jurupará",
  },
  "mirante-figueira": {
    image: "/assets/atracoes/mirante.jpg",
    imageAlt: "Mirante com vista de montanhas",
  },
  capelinha: {
    image: "/assets/atracoes/templo.jpg",
    imageAlt: "Patrimônio e fé em Ibiúna",
  },
  "templo-nippakuji": {
    image: "/assets/atracoes/templo.jpg",
    imageAlt: "Templo e jardim de tradição japonesa",
  },
  "sitio-chibana": {
    image: "/assets/atracoes/jardim-oriental.jpg",
    imageAlt: "Experiência rural e cultural japonesa em Ibiúna",
  },
  "golf-ibiuna": {
    image: "/assets/atracoes/trilha.jpg",
    imageAlt: "Verde e lazer ao ar livre em Ibiúna",
  },
};

const regionMeta: Record<
  string,
  { image: string; imageAlt: string; lead: string }
> = {
  represa: {
    image: "/assets/atracoes/represa.jpg",
    imageAlt: "Represa e montanhas próximas ao Ibiunature Aqua",
    lead: "A Itupararanga é o quintal aquático da região: pôr do sol, esportes náuticos e dias sem pressa — a minutos do Aqua.",
  },
  "sao-roque": {
    image: "/assets/atracoes/vinicola.jpg",
    imageAlt: "Vinhedos na Rota do Vinho de São Roque",
    lead: "A Terra do Vinho fica a cerca de meia hora: vinícolas históricas, degustações e mesas que valem o passeio.",
  },
  piedade: {
    image: "/assets/atracoes/cerejeiras.jpg",
    imageAlt: "Cerejeiras e natureza em Piedade",
    lead: "Natureza, cultura oriental e trilhas: Pedra do Elefante, jardim e torii, cerejeiras e cachoeiras da Mata Atlântica.",
  },
  ibiuna: {
    image: "/assets/atracoes/mirante.jpg",
    imageAlt: "Paisagem de serra em Ibiúna",
    lead: "Na própria cidade: parque estadual, mirantes, templos, história e lazer — o melhor de Ibiúna ao redor do resort.",
  },
};

export const ATRACOES_SITE_HERO = "/assets/atracoes/hero.jpg";

export const ATRACOES_SITE_INTRO =
  "Hospedado no Ibiunature Aqua Clube, você está no coração de Ibiúna — com a Represa de Itupararanga, a Rota do Vinho de São Roque e as belezas de Piedade a poucos quilômetros.";

export const atracoesSiteRegioes: AtracaoSiteRegiao[] = atracoesRegioes.map((regiao) => {
  const meta = regionMeta[regiao.id] ?? {
    image: ATRACOES_SITE_HERO,
    imageAlt: regiao.title,
    lead: regiao.subtitle,
  };

  return {
    ...regiao,
    ...meta,
    items: regiao.items.map((item) => {
      const img = imagesById[item.id] ?? {
        image: meta.image,
        imageAlt: item.name,
      };
      return { ...item, ...img };
    }),
  };
});

export { formatAtracaoDistance, atracaoDirectionsUrl };
