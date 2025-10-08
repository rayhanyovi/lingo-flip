// src/lib/api/schemas.ts
import { z } from "zod";

export const VocabLevelSchema = z.enum([
  "beginner",
  "intermediate",
  "advanced",
]);

export const VocabCardSchema = z.object({
  id: z.string(),
  level: VocabLevelSchema,
  hangul: z.string(),
  romanization: z.string().nullable(),
  meaning_id: z.string().nullable(),
  meaning_en: z.string().nullable(),
  example_ko: z.string().nullable(),
  example_id: z.string().nullable(),
  example_en: z.string().nullable(),
  image_path: z.string().nullable(),
  is_active: z.boolean(),
});

export const GetCardsResponseSchema = z.array(VocabCardSchema);

export const UpsertCardRequestSchema = z.object({
  id: z.string().uuid().optional(),
  level: VocabLevelSchema,
  hangul: z.string().min(1),
  romanization: z.string().nullable().optional(),
  meaning_id: z.string().nullable().optional(),
  meaning_en: z.string().nullable().optional(),
  example_ko: z.string().nullable().optional(),
  example_id: z.string().nullable().optional(),
  example_en: z.string().nullable().optional(),
  image_path: z.string().nullable().optional(),
  is_active: z.boolean().optional(),
});

export const UpsertCardResponseSchema = VocabCardSchema;

export const SignedUploadUrlResponseSchema = z.object({
  url: z.string(),
  token: z.string(),
});
