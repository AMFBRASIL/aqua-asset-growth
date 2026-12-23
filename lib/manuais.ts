/** Dúvidas de funcionamento / manuais do apartamento e do clube */

export type ManualItem = {
  id: string;
  title: string;
  summary: string;
  body: string;
  /**
   * Link do vídeo no YouTube do Ibiunature Aqua.
   * Ex.: https://www.youtube.com/watch?v=XXXX ou https://youtu.be/XXXX
   * Vazio = botão "Vídeo em breve".
   */
  youtubeUrl: string;
};

export const manuaisFuncionamento: ManualItem[] = [
  {
    id: "wifi",
    title: "Wi-Fi",
    summary: "Rede ibiunature-visitantes · sem senha",
    body: "Conecte-se à rede Wi-Fi ibiunature-visitantes. O acesso é livre e não exige senha. Se o portal de autenticação abrir, informe CPF, e-mail e telefone em /wifi. Se o aparelho não listar a rede ou a conexão falhar, aproxime-se de uma área comum com sinal ou fale com o Concierge pelo WhatsApp.",
    youtubeUrl: "",
  },
  {
    id: "ar-condicionado",
    title: "Ar-condicionado",
    summary: "Ligar, temperatura e modos",
    body: "Use o controle remoto apontado para o aparelho. Prefira 22–24°C para conforto e economia. Mantenha portas e janelas fechadas. Se o aparelho não responder, verifique as pilhas do controle e fale com o Concierge.",
    youtubeUrl: "",
  },
  {
    id: "tv",
    title: "TV e streaming",
    summary: "Canais e apps",
    body: "Ligue a TV e o aparelho de streaming (se houver). Conecte-se ao Wi-Fi e use sua conta nos apps. Em caso de falha de sinal ou apps, reinicie a TV e o modem. Dúvidas? Concierge no WhatsApp.",
    youtubeUrl: "",
  },
  {
    id: "churrasqueira",
    title: "Churrasqueira e áreas comuns",
    summary: "Uso compartilhado do clube",
    body: "As áreas de lazer e churrasqueira são compartilhadas. Reserve ou verifique disponibilidade com a equipe/Concierge quando necessário. Deixe o espaço limpo após o uso e respeite o horário e as regras do condomínio/clube.",
    youtubeUrl: "",
  },
  {
    id: "lixo-e-silencio",
    title: "Lixo e silêncio",
    summary: "Boas práticas da estadia",
    body: "Descarte o lixo nos locais indicados. Evite barulho excessivo à noite para o conforto de todos. Em caso de emergência ou incidente, acione o Concierge ou a segurança do empreendimento.",
    youtubeUrl: "",
  },
  {
    id: "checkout",
    title: "Check-out",
    summary: "Ao sair do apartamento",
    body: "Desligue luzes, ar-condicionado e eletrodomésticos. Feche portas e janelas. Deixe as chaves no local combinado. Em dúvida sobre horário ou procedimentos, confirme com o Concierge.",
    youtubeUrl: "",
  },
];

export function manualVideoReady(item: ManualItem) {
  return Boolean(item.youtubeUrl?.trim());
}
