import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const id = params.id;
  if (!id) return Response.json({ error: "Missing id" }, { status: 400 });

  const fileName = `${id}.webp`;
  const bucket = "cards";

  const supabaseAdmin = await getSupabaseAdmin();
  const { data, error } = await supabaseAdmin.storage
    .from(bucket)
    .createSignedUploadUrl(`beginner/${fileName}`);

  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json(data);
}
