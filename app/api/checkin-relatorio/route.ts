import { NextResponse } from "next/server";
import { isCheckinReportAuthenticated, isCheckinReportConfigured } from "@/lib/checkin-report-auth";
import { getCheckin, listCheckins } from "@/lib/checkin-store";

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
    const id = new URL(request.url).searchParams.get("id")?.trim();
    if (id) {
      const checkin = await getCheckin(id);
      if (!checkin) {
        return NextResponse.json({ error: "Check-in não encontrado." }, { status: 404 });
      }
      return NextResponse.json({ checkin });
    }

    const checkins = await listCheckins();
    return NextResponse.json({ checkins, total: checkins.length });
  } catch (e) {
    console.error("[api/checkin-relatorio]", e);
    return NextResponse.json(
      { error: "Não foi possível carregar os check-ins." },
      { status: 500 }
    );
  }
}
