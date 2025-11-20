import { NextResponse } from "next/server";
import OpenAI from "openai";
import { toFile } from "openai/uploads";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Force Node runtime so Buffer works reliably
export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      console.error("Missing OPENAI_API_KEY");
      return NextResponse.json(
        { error: "Missing OPENAI_API_KEY on server" },
        { status: 500 }
      );
    }

    // Get the multipart/form-data sent from the front end
    const formData = await req.formData();
    const file = formData.get("file");

    // IMPORTANT: Your front end must send the blob under the key "file"
    if (!file || !(file instanceof Blob)) {
      console.error("No valid 'file' field in formData");
      return NextResponse.json(
        { error: "No audio file found in formData under key 'file'" },
        { status: 400 }
      );
    }

    // Convert the Blob to a Buffer so we can feed it into OpenAI
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Convert Buffer into a File object that the OpenAI SDK understands
    const openaiFile = await toFile(buffer, "recording.webm");

    // Call Whisper (audio transcription)
    const transcription = await openai.audio.transcriptions.create({
      file: openaiFile,
      model: "whisper-1",
      language: "en",
    });

    // Return text back to the browser as JSON
    return NextResponse.json({ text: transcription.text });
  } catch (err: any) {
    console.error("Transcription error:", err);
    return NextResponse.json(
      {
        error: "Transcription failed on server",
        details: String(err?.message || err),
      },
      { status: 500 }
    );
  }
}

