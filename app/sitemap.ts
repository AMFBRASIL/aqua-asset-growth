import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[0]["changeFrequency"] }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/airbnb", priority: 0.95, changeFrequency: "daily" },
    { path: "/conhecer", priority: 0.9, changeFrequency: "weekly" },
    { path: "/alugar", priority: 0.85, changeFrequency: "weekly" },
    { path: "/servicos", priority: 0.92, changeFrequency: "weekly" },
    { path: "/servicos/produtos", priority: 0.88, changeFrequency: "weekly" },
    { path: "/servicos/produtos/selfmart", priority: 0.86, changeFrequency: "daily" },
    { path: "/servicos/cozinha", priority: 0.85, changeFrequency: "monthly" },
    { path: "/servicos/manuais", priority: 0.85, changeFrequency: "monthly" },
    { path: "/servicos/regras", priority: 0.88, changeFrequency: "monthly" },
    { path: "/servicos/redes", priority: 0.75, changeFrequency: "monthly" },
    { path: "/servicos/entrada-saida", priority: 0.9, changeFrequency: "monthly" },
    { path: "/atracoes", priority: 0.88, changeFrequency: "monthly" },
    { path: "/checkin", priority: 0.9, changeFrequency: "monthly" },
    { path: "/checkout", priority: 0.88, changeFrequency: "monthly" },
    { path: "/localizacao", priority: 0.8, changeFrequency: "monthly" },
    { path: "/atracoes-ibiuna", priority: 0.86, changeFrequency: "monthly" },
    { path: "/contato", priority: 0.7, changeFrequency: "monthly" },
  ];

  return routes.map((r) => ({
    url: `${SITE_URL}${r.path === "/" ? "" : r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
