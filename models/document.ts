import mongoose from "mongoose"

const DocumentSchema = new mongoose.Schema({
  fileName: String,
  uploadDate: {
    type: Date,
    default: Date.now
  }
})

export const Document =
  mongoose.models.Document ||
  mongoose.model("Document", DocumentSchema)