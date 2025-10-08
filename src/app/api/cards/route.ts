// src\app\api\cards\route.ts

import { z } from "zod";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

const CardSchema = z.object({
  id: z.string().uuid().optional(),
  level: z.enum(["beginner", "intermediate", "advanced"]),
  hangul: z.string().min(1),
  romanization: z.string().optional().nullable(),
  meaning_id: z.string().optional().nullable(),
  meaning_en: z.string().optional().nullable(),
  example_ko: z.string().optional().nullable(),
  example_id: z.string().optional().nullable(),
  example_en: z.string().optional().nullable(),
  image_path: z.string().optional().nullable(),
  is_active: z.boolean().default(true),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const level = searchParams.get("level") ?? "beginner";

  const supabaseAdmin = await getSupabaseAdmin();
  const { data, error } = await supabaseAdmin
    .from("vocab_cards")
    .select(
      "id, level, hangul, romanization, meaning_id, meaning_en, example_ko, example_id, example_en, image_path, is_active"
    )
    .eq("is_active", true)
    .eq("level", level)
    .limit(2000);

  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json(data);
}

export async function POST(request: Request) {
  const json = await request.json();
  const parseResult = CardSchema.safeParse(json);
  if (!parseResult.success) {
    return Response.json(
      { error: "Invalid payload", details: parseResult.error.flatten() },
      { status: 400 }
    );
  }

  const payload = parseResult.data;
  const supabaseAdmin = await getSupabaseAdmin();
  const { data, error } = await supabaseAdmin
    .from("vocab_cards")
    .upsert(payload)
    .select()
    .single();

  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json(data);
}
