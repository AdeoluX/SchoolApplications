const mongoose = require("mongoose");
const { Schema } = mongoose;

const documentSchema = new Schema({
  _id: { type: mongoose.Schema.Types.ObjectId, auto: true },
  reference: { type: String, required: true },
  referenceId: { type: mongoose.Schema.Types.ObjectId, required: true },
  fileUrl: { type: String, required: true },
  type: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "DocumentType",
    required: true,
  },
  uploadedAt: { type: Date, default: Date.now },
});

const Document = mongoose.model("Document", documentSchema);

module.exports = Document;
