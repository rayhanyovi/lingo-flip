// src/lib/api/cards.ts
import { request } from "@/lib/http";
import {
  GetCardsResponseSchema,
  UpsertCardRequestSchema,
  UpsertCardResponseSchema,
  SignedUploadUrlResponseSchema,
  VocabLevelSchema,
} from "@/lib/schemas/card";
import type { UpsertCardRequest, VocabLevel } from "@/types";

export async function getCards(params: { level?: VocabLevel } = {}) {
  const level = params.level ?? "beginner";
  // validate params early for DX
  VocabLevelSchema.parse(level);
  return request(
    "/api/cards",
    { query: { level }, next: { revalidate: 60 } },
    GetCardsResponseSchema
  );
}

export async function upsertCard(body: UpsertCardRequest) {
  UpsertCardRequestSchema.parse(body);
  return request(
    "/api/cards",
    { method: "POST", body },
    UpsertCardResponseSchema
  );
}

// Signed upload URL
export async function getSignedUploadUrl(id: string) {
  if (!id) throw new Error("id is required");
  return request(
    `/api/cards/${id}/image`,
    { method: "POST" },
    SignedUploadUrlResponseSchema
  );
}
