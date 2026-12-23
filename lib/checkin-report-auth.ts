import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const CHECKIN_REPORT_COOKIE = "checkin_relatorio";

function reportPassword() {
  return process.env.CHECKIN_REPORT_PASSWORD?.trim() || "";
}

export function isCheckinReportConfigured() {
  return Boolean(reportPassword());
}

export function checkinReportToken() {
  const password = reportPassword();
  if (!password) return "";
  return createHmac("sha256", password).update("ibiunature-checkin-relatorio").digest("hex");
}

export function passwordMatches(input: string) {
  const password = reportPassword();
  if (!password) return false;
  const a = Buffer.from(input);
  const b = Buffer.from(password);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function isCheckinReportAuthenticated() {
  const expected = checkinReportToken();
  if (!expected) return false;
  const jar = await cookies();
  const value = jar.get(CHECKIN_REPORT_COOKIE)?.value || "";
  const a = Buffer.from(value);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
