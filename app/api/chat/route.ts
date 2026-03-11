import { createEmbedding } from "@/lib/embeddings";
import { genAI } from "@/lib/gemini";
import { collection } from "@/lib/vectorStore";

export async function POST(req: Request){
    try {
        const {question} = await req.json()
        if(!question){
            return Response.json({error: "Question required"})
        }
    const queryEmbedding = await createEmbedding(question)
    
    const results = await collection.query({
        queryEmbeddings: [queryEmbedding],
        nResults: 4
    })
    
    const context = results.documents[0].join("\n")
    
    const model = genAI.getGenerativeModel({
        model: "gemini-1.5-flash"
    })
    
    const prompt = `Answer the question using the context below.
    Context:${context}
    Question: ${question}
    `
    const result = await model.generateContent(prompt)

    return Response.json({
        answer: result.response.text() 
    })
    } catch (error) {
        console.log(error)
        return Response.json({error: "Chat failed"})
    }
}