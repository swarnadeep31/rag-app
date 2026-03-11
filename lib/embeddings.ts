import { genAI } from "./gemini";

export async function createEmbedding(text:string) {
    const model = genAI.getGenerativeModel({
        model: "text-embedding-004"
    })

    const result = await model.embedContent(text)

    return result.embedding.values
}