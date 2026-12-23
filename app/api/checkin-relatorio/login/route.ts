import { NextResponse } from "next/server";
import {
  CHECKIN_REPORT_COOKIE,
  checkinReportToken,
  isCheckinReportConfigured,
  passwordMatches,
} from "@/lib/checkin-report-auth";

export async function POST(request: Request) {
  if (!isCheckinReportConfigured()) {
    return NextResponse.json(
      { error: "Relatório ainda não configurado. Defina CHECKIN_REPORT_PASSWORD." },
      { status: 503 }
    );
  }

  let json: { password?: string };
  try {
    json = (await request.json()) as { password?: string };
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  const password = typeof json.password === "string" ? json.password : "";
  if (!passwordMatches(password)) {
    return NextResponse.json({ error: "Senha inválida." }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(CHECKIN_REPORT_COOKIE, checkinReportToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return res;
}
