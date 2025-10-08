export type VocabLevel = "beginner" | "intermediate" | "advanced";

export interface VocabCard {
  id: string;
  level: VocabLevel;
  hangul: string;
  romanization: string | null;
  meaning_id: string | null;
  meaning_en: string | null;
  example_ko: string | null;
  example_id: string | null;
  example_en: string | null;
  image_path: string | null;
  is_active: boolean;
}

export interface UpsertCardRequest {
  id?: string;
  level: VocabLevel;
  hangul: string;
  romanization?: string | null;
  meaning_id?: string | null;
  meaning_en?: string | null;
  example_ko?: string | null;
  example_id?: string | null;
  example_en?: string | null;
  image_path?: string | null;
  is_active?: boolean;
}

export interface ApiError {
  error: string;
  details?: unknown;
}

export type GetCardsResponse = VocabCard[] | ApiError;
export type UpsertCardResponse = VocabCard | ApiError;

export interface SignedUploadUrlResponse {
  url: string;
  token: string;
}
