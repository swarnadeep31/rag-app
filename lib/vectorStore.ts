import { ChromaClient } from "chromadb";

const client = new ChromaClient()

export const collection = await client.createCollection({
    name: "documents"
})