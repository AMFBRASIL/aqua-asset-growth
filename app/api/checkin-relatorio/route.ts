import { NextResponse } from "next/server";
import { isCheckinReportAuthenticated, isCheckinReportConfigured } from "@/lib/checkin-report-auth";
import { getCheckin, listCheckins } from "@/lib/checkin-store";
import { getCheckout, listCheckouts } from "@/lib/checkout-store";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!isCheckinReportConfigured()) {
    return NextResponse.json(
      { error: "Relatório ainda não configurado. Defina CHECKIN_REPORT_PASSWORD." },
      { status: 503 }
    );
  }
  if (!(await isCheckinReportAuthenticated())) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const params = new URL(request.url).searchParams;
    const id = params.get("id")?.trim();
    if (id) {
      if (params.get("tipo") === "checkout") {
        const checkout = await getCheckout(id);
        if (!checkout) {
          return NextResponse.json({ error: "Check-out não encontrado." }, { status: 404 });
        }
        return NextResponse.json({ checkout });
      }
      const checkin = await getCheckin(id);
      if (!checkin) {
        return NextResponse.json({ error: "Check-in não encontrado." }, { status: 404 });
      }
      return NextResponse.json({ checkin });
    }

    const [checkins, checkouts] = await Promise.all([listCheckins(), listCheckouts()]);
    return NextResponse.json({ checkins, checkouts, total: checkins.length + checkouts.length });
  } catch (e) {
    console.error("[api/checkin-relatorio]", e);
    return NextResponse.json(
      { error: "Não foi possível carregar os registros." },
      { status: 500 }
    );
  }
}
