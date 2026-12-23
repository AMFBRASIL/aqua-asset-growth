import type { SelfmartProduct } from "@/lib/selfmart-catalog";

export type { SelfmartProduct };

type SelfmartApiProduct = {
  id?: number;
  name?: string;
  description?: string;
  image_url?: string | null;
  unit_type?: string | null;
  requires_refrigeration?: boolean;
};

type SelfmartApiResponse = {
  products?: SelfmartApiProduct[];
};

const DEFAULT_BASE = "https://app.selfmart.com.br";
const PAGE_LIMIT = 50;
const MAX_PAGES = 20;

function env(name: string) {
  return process.env[name]?.trim() || "";
}

function mapProduct(raw: SelfmartApiProduct): SelfmartProduct | null {
  if (typeof raw.id !== "number" || !raw.name?.trim()) return null;
  return {
    id: raw.id,
    name: raw.name.trim(),
    description: (raw.description || "").trim(),
    imageUrl: raw.image_url?.trim() || null,
    unitType: raw.unit_type?.trim() || null,
    requiresRefrigeration: Boolean(raw.requires_refrigeration),
  };
}

/** Lista os produtos da lojinha Selfmart. Sem preços. */
export async function fetchSelfmartProducts(): Promise<SelfmartProduct[]> {
  const apiKey = env("SELFMART_API_KEY");
  if (!apiKey) {
    throw new Error("SELFMART_API_KEY não configurada.");
  }

  const base = env("SELFMART_API_BASE") || DEFAULT_BASE;
  const byId = new Map<number, SelfmartProduct>();

  for (let page = 1; page <= MAX_PAGES; page++) {
    const url = `${base}/api/admin/products?page=${page}&limit=${PAGE_LIMIT}`;
    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: "application/json",
      },
      next: { revalidate: 120 },
    });

    if (!res.ok) {
      throw new Error(`Selfmart API retornou ${res.status}.`);
    }

    const data = (await res.json()) as SelfmartApiResponse;
    const batch = Array.isArray(data.products) ? data.products : [];

    for (const raw of batch) {
      const product = mapProduct(raw);
      if (product) byId.set(product.id, product);
    }

    if (batch.length < PAGE_LIMIT) break;
  }

  return [...byId.values()].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
}
