import { WHATSAPP_MESSAGE_PREFIX, WHATSAPP_E164 } from "@/lib/site";

/** Mini mercado Selfmart — Ibiunature Aqua (acesso via QR Code) */

export const SELFMART_BRAND = "Selfmart";

export const SELFMART_REGISTER_URL = "https://app.selfmart.com.br/auth/register";
export const SELFMART_LOGIN_URL = "https://app.selfmart.com.br/auth";

/** WhatsApp suporte Selfmart — Cristiano (11) 92006-9049 */
export const SELFMART_SUPPORT_WHATSAPP_E164 = WHATSAPP_E164; // 5511920069049

export const SELFMART_COPY = {
  welcome: "Bem-vindo ao Selfmart",
  intro:
    "O mini mercado Selfmart da Ibiunature Aqua funciona 100% pelo aplicativo: escolha os produtos, escaneie e pague pelo app — rápido, sem fila e sem caixa.",
  hint: "Cadastre-se no primeiro acesso ou entre se já for cliente. Compras somente pelo app.",
} as const;

export function selfmartWhatsAppSupport() {
  const msg = `${WHATSAPP_MESSAGE_PREFIX}estou no Selfmart da Ibiunature Aqua e preciso de suporte / atendimento com o Cristiano. Pode me ajudar?`;
  return `https://wa.me/${SELFMART_SUPPORT_WHATSAPP_E164}?text=${encodeURIComponent(msg)}`;
}
