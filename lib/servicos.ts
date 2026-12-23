/**
 * Catálogo do Concierge Digital — Alimentação da Região
 * Parceiros locais com entrega no Ibiunature Aqua Resort.
 */

export type ServicoParceiro = {
  id: string;
  name: string;
  headline: string;
  description: string;
  tags: string[];
  ctaLabel: string;
  href: string;
  image: string;
  imageAlt: string;
  channelLabel: string;
  icon: "bakery" | "burger" | "pizza" | "drinks" | "pharmacy" | "market" | "general";
  /** whatsapp = abre WhatsApp; pedido = link de cardápio; internal = rota do site */
  channel: "whatsapp" | "pedido" | "internal";
  internal?: boolean;
};

export const SERVICOS_DISCLAIMER =
  "O Mini Mercado Selfmart Aqua fica no próprio resort, ao lado do Salão de Jogos. Os demais parceiros entregam no Ibiunature Aqua. O resort atua apenas como facilitador: cada parceiro é responsável por produtos, preços, disponibilidade, entrega e atendimento.";

/** Mensagem padrão: hóspede identifica que está no Ibiunature Aqua Resort */
function parceiroWhatsAppUrl(e164: string, complemento: string) {
  const text = `Olá, estou no Ibiunature Aqua Resort e gostaria de mais informações ${complemento}.`;
  return `https://wa.me/${e164}?text=${encodeURIComponent(text)}`;
}

export const servicosParceiros: ServicoParceiro[] = [
  {
    id: "selfmart",
    name: "Mini Mercado Selfmart Aqua",
    headline: "Produtos da loja, ao lado do Salão de Jogos.",
    description:
      "Mini mercado Selfmart no Ibiunature Aqua. Veja os produtos e compre aqui mesmo, ao lado do Salão de Jogos.",
    tags: ["🛒 Mini mercado", "📍 No resort", "🧊 Conveniência"],
    ctaLabel: "Ver produtos",
    href: "/servicos/produtos/selfmart",
    image: "/assets/selfmart.jpg",
    imageAlt: "Mini Mercado Selfmart Aqua",
    channelLabel: "Loja no resort",
    icon: "market",
    channel: "internal",
    internal: true,
  },
  {
    id: "hamburgueria",
    name: "Hamburgueria Artesanal",
    headline: "Lanches artesanais com entrega no resort.",
    description:
      "Peça lanches artesanais pelo WhatsApp. Informe que você está no Ibiunature Aqua Resort. O estabelecimento faz entrega.",
    tags: ["🍔 Lanches", "🚚 Entrega", "📱 WhatsApp"],
    ctaLabel: "Chamar no WhatsApp",
    href: parceiroWhatsAppUrl("5515997969022", "dos lanches"),
    image: "/assets/servico-hamburguer.jpg",
    imageAlt: "Hambúrguer artesanal",
    channelLabel: "WhatsApp (15) 99796-9022",
    icon: "burger",
    channel: "whatsapp",
  },
  {
    id: "pizzaria-lima",
    name: "Pizzaria Lima",
    headline: "Peça pizza pelo cardápio digital.",
    description:
      "Pizzaria Lima com pedido online. Abra o cardápio, escolha a pizza e peça a entrega no Ibiunature Aqua Resort.",
    tags: ["🍕 Pizza", "🚚 Entrega", "📱 Pedido online"],
    ctaLabel: "Fazer pedido",
    href: "https://app.cardapioweb.com/pizzarialima#promocoes",
    image: "/assets/servico-pizza-lima.jpg",
    imageAlt: "Pizza da Pizzaria Lima",
    channelLabel: "Cardápio digital",
    icon: "pizza",
    channel: "pedido",
  },
  {
    id: "pizzaria-djalma",
    name: "Pizzaria Djalma",
    headline: "Pizza com pedido pelo WhatsApp.",
    description:
      "Pizzaria Djalma: chame no WhatsApp, informe que você está no Ibiunature Aqua Resort e peça a entrega.",
    tags: ["🍕 Pizza", "🚚 Entrega", "📱 WhatsApp"],
    ctaLabel: "Chamar no WhatsApp",
    href: parceiroWhatsAppUrl("5515997845197", "das pizzas"),
    image: "/assets/servico-pizza-djalma.jpg",
    imageAlt: "Pizza da Pizzaria Djalma",
    channelLabel: "WhatsApp (15) 99784-5197",
    icon: "pizza",
    channel: "whatsapp",
  },
  {
    id: "padaria",
    name: "Padaria",
    headline: "Pães, lanches, bolos e café da manhã com entrega.",
    description:
      "Padaria da região com pães, lanches, bolos e outras delícias. Fale pelo WhatsApp dizendo que está no Ibiunature Aqua Resort. Faz entrega.",
    tags: ["🥖 Pães", "🥪 Lanches", "🍰 Bolos", "🚚 Entrega"],
    ctaLabel: "Chamar no WhatsApp",
    href: parceiroWhatsAppUrl("5515997762019", "dos pães, lanches e bolos"),
    image: "/assets/servico-padaria.jpg",
    imageAlt: "Pães, lanches e bolos da padaria",
    channelLabel: "WhatsApp (15) 99776-2019",
    icon: "bakery",
    channel: "whatsapp",
  },
  {
    id: "emporio-paruru",
    name: "Empório Paruru",
    headline: "Vinhos, gelo e outras coisas com entrega.",
    description:
      "Empório em Paruru: vinhos, gelo e outros itens para a estadia. Chame no WhatsApp informando que está no Ibiunature Aqua Resort. Faz entrega.",
    tags: ["🍷 Vinhos", "🧊 Gelo", "🛒 Outros itens", "🚚 Entrega"],
    ctaLabel: "Chamar no WhatsApp",
    href: parceiroWhatsAppUrl("5515998307719", "dos vinhos, gelo e outros produtos"),
    image: "/assets/servico-emporio.jpg",
    imageAlt: "Vinhos, gelo e itens do Empório Paruru",
    channelLabel: "WhatsApp (15) 99830-7719",
    icon: "drinks",
    channel: "whatsapp",
  },
  {
    id: "farmacia",
    name: "Farmácia",
    headline: "Medicamentos e cuidados pessoais com entrega.",
    description:
      "Farmácia da região para remédios, higiene e itens de cuidado. Chame no WhatsApp informando que está no Ibiunature Aqua Resort. Faz entrega.",
    tags: ["💊 Medicamentos", "🧴 Higiene", "🚚 Entrega"],
    ctaLabel: "Chamar no WhatsApp",
    href: parceiroWhatsAppUrl("5515997773333", "dos produtos da farmácia"),
    image: "/assets/servico-farmacia.jpg",
    imageAlt: "Itens de farmácia e cuidados pessoais",
    channelLabel: "WhatsApp (15) 99777-3333",
    icon: "pharmacy",
    channel: "whatsapp",
  },
];

export function servicoHrefReady(s: ServicoParceiro) {
  return Boolean(s.href?.trim());
}
