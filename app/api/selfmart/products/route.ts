import { NextResponse } from "next/server";
import { fetchSelfmartProducts } from "@/lib/selfmart-products";

export const revalidate = 120;

export async function GET() {
  try {
    const products = await fetchSelfmartProducts();
    return NextResponse.json({ products, total: products.length });
  } catch {
    return NextResponse.json(
      { error: "Não foi possível carregar os produtos agora. Tente de novo em instantes." },
      { status: 502 }
    );
  }
}
