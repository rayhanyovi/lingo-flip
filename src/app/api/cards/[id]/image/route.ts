// Placeholder route handler for /api/cards/[id]/image.
// This endpoint is not yet implemented.
// This file exists to prevent build errors.
// You can safely remove or replace this file when implementing the feature.

export async function GET() {
  return Response.json({ message: "Not implemented" }, { status: 501 });
}

// //TODO: Define type
// export async function POST(_request: any, { params }: { params: { id: any } }) {
//   const id = params.id;
//   if (!id) return Response.json({ error: "Missing id" }, { status: 400 });

//   const fileName = `${id}.webp`;
//   const bucket = "cards";

//   const supabaseAdmin = await getSupabaseAdmin();
//   const { data, error } = await supabaseAdmin.storage
//     .from(bucket)
//     .createSignedUploadUrl(`beginner/${fileName}`);

//   if (error) return Response.json({ error: error.message }, { status: 500 });
//   return Response.json(data);
// }
