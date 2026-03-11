import { chunkText } from "@/lib/chunking";
import { createEmbedding } from "@/lib/embeddings";
import { extractPDF } from "@/lib/pdf";
import { v4 as uuid } from "uuid";
import { collection } from "@/lib/vectorStore";
import { connectedDB } from "@/lib/db";
import { Document } from "@/models/document";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return Response.json({ error: "No file uploaded" });
    }
    await connectedDB();
    const doc = await Document.create({
      fileName: file.name,
    });

    const buffer = Buffer.from(await file.arrayBuffer());

    const text = await extractPDF(buffer);

    if (!text) {
      return Response.json({ error: "Failed to extreat text" });
    }

    const chunks = chunkText(text);

    const embeddings = await Promise.all(
      chunks.map((chunk) => createEmbedding(chunk)),
    );

    const ids = chunks.map(() => uuid());

    await collection.add({
      ids,
      embeddings,
      documents: chunks,
      metadatas: chunks.map(() => ({
        documentId: doc._id.toString(),
      })),
    });
    return Response.json({
      message: "PDF prossed sucessfully",
    });
  } catch (error) {
    console.log(error);
    return Response.json({ error: "uplaod failed" });
  }
}
