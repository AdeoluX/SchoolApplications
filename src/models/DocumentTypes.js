const mongoose = require("mongoose");
const { Schema } = mongoose;

const documentTypeSchema = new Schema({
  _id: { type: mongoose.Schema.Types.ObjectId, auto: true },
  agencyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Agency",
    required: true,
  },
  name: { type: String, required: true },
  description: { type: String },
  documentFormat: {
    type: [String],
    required: true,
  },
  createdAt: { type: Date, default: Date.now },
  requiredForLevels: {
    type: [String],
    enum: ["bachelors", "masters", "doctorate"],
    default: [],
  },
});

const DocumentType = mongoose.model("DocumentType", documentTypeSchema);

module.exports = DocumentType;
