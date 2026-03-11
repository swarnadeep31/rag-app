import {PDFParse} from "pdf-parse"

export async function extractPDF(file:Buffer) : Promise<string> {

    try {
        const data =  new PDFParse(file)
        const result = await data.getText()
        return result.text
    } catch (error) {
        console.log("Error extracting the pdf", error)
        throw new Error("PDF Extraction Failed")
    }
}