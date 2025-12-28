const mongoose = require("mongoose");
const { Schema } = mongoose;

const agencySchema = new Schema({
  _id: { type: mongoose.Schema.Types.ObjectId, auto: true },
  name: { type: String, required: true },
  subscriptionTier: { type: String, enum: ["basic", "pro", "enterprise"] },
  createdAt: { type: Date, default: Date.now },
  rn: { type: String },
  selectedCountries: {
    type: [Object],
    default: [],
  },
  workflowSettings: [
    {
      name: { type: String, required: true }, // e.g., "Counselling"
      order: { type: Number, required: true }, // 1, 2, 3...
      description: String,
    },
  ],
});

const Agency = mongoose.model("Agency", agencySchema);

module.exports = Agency;
