/** Serviços de cozinha / louça — Ibiunature Aqua */

export type CozinhaServico = {
  id: string;
  title: string;
  hint: string;
  price: number;
};

export const COZINHA_SERVICOS: CozinhaServico[] = [
  {
    id: "cafe",
    title: "Fazer café da manhã",
    hint: "Preparo do café da manhã no apartamento",
    price: 150,
  },
  {
    id: "almoco",
    title: "Cozinhar almoço",
    hint: "Preparo do almoço no apartamento",
    price: 150,
  },
  {
    id: "louca-lixo",
    title: "Recolher lixo + lavar louça",
    hint: "Limpeza de louça e recolhimento do lixo",
    price: 100,
  },
];

export function formatCozinhaPrice(price: number) {
  return price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}
