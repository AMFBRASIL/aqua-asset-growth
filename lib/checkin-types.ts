export type CheckinListItem = {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  signedAt: string;
  signedAtLocal: string;
  photoCount: number;
  companions: string[];
  emailContratosTo: string | null;
  emailContratosStatus: string | null;
  emailHospedeStatus: string | null;
  emailError: string | null;
};

export type CheckinDetail = CheckinListItem & {
  contractVersion: string;
  signatureDataUrl: string;
  photos: string[];
};

export type CheckoutListItem = {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  submittedAt: string;
  submittedAtLocal: string;
  tudoBem: boolean;
  teveProblema: boolean;
  photoCount: number;
  emailContratosTo: string | null;
  emailContratosStatus: string | null;
  emailHospedeStatus: string | null;
  emailError: string | null;
};

export type CheckoutDetail = CheckoutListItem & {
  problemaDetalhe: string;
  sugestoes: string;
  signatureDataUrl: string;
  photos: string[];
};
