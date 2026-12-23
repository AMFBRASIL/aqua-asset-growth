export type SelfmartProduct = {
  id: number;
  name: string;
  description: string;
  imageUrl: string | null;
  unitType: string | null;
  requiresRefrigeration: boolean;
};
