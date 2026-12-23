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
