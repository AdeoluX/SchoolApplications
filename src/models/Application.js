const mongoose = require("mongoose");
const { Schema } = mongoose;

const stageTrackerSchema = new Schema(
  {
    stage: {
      type: String, // No enum here anymore, it's dynamic
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "in_progress", "completed", "rejected"],
      default: "in_progress",
    },
    actionDate: { type: Date, default: Date.now },
    performedBy: {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        refPath: "workflow.performedBy.onModel",
      },
      role: { type: String, required: true },
      onModel: { type: String, enum: ["User", "Student"], required: true },
    },
    notes: { type: String },
  },
  { _id: false }
);

const applicationSchema = new Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    agencyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Agency",
      required: true,
    },

    // Current position matches the 'name' in Agency.workflowSettings
    currentStage: { type: String },

    workflow: [stageTrackerSchema],
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);

const Application = mongoose.model("Application", applicationSchema);
module.exports = Application;
