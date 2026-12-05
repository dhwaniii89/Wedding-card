import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { ACCEPTED_TYPES, MAX_PHOTO_BYTES } from "@/lib/photos";

/**
 * Issues short-lived tokens so guests' browsers upload photos straight to Vercel Blob
 * (direct upload avoids the 4.5 MB serverless body limit, so 15 MB photos work).
 */
export async function POST(request: Request): Promise<NextResponse> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json({ error: "Photo uploads are not configured yet." }, { status: 503 });
  }

  const body = (await request.json()) as HandleUploadBody;

  try {
    const json = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        if (!pathname.startsWith("guest-photos/")) throw new Error("Invalid upload path");
        return {
          allowedContentTypes: ACCEPTED_TYPES,
          maximumSizeInBytes: MAX_PHOTO_BYTES,
          addRandomSuffix: true,
        };
      },
      onUploadCompleted: async () => {
        // Photos are listed in the Vercel dashboard → Storage → Blob → guest-photos/.
      },
    });
    return NextResponse.json(json);
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 400 });
  }
}
