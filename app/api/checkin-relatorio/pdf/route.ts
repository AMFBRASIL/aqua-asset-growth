import { NextResponse } from "next/server";
import { isCheckinReportAuthenticated, isCheckinReportConfigured } from "@/lib/checkin-report-auth";
import { buildCheckinPdf, checkinPdfFilename } from "@/lib/checkin-pdf";
import { getCheckin } from "@/lib/checkin-store";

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

  const id = new URL(request.url).searchParams.get("id")?.trim();
  if (!id) {
    return NextResponse.json({ error: "Informe o check-in." }, { status: 400 });
  }

  try {
    const checkin = await getCheckin(id);
    if (!checkin) {
      return NextResponse.json({ error: "Check-in não encontrado." }, { status: 404 });
    }
    const pdf = await buildCheckinPdf(checkin);
    return new NextResponse(new Uint8Array(pdf), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${checkinPdfFilename(checkin)}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (e) {
    console.error("[api/checkin-relatorio/pdf]", e);
    return NextResponse.json({ error: "Não foi possível gerar o PDF." }, { status: 500 });
  }
}
