const e = require("express");
const mongoose = require("mongoose");

const { Schema } = mongoose;

const StudentSchema = new Schema(
  {
    firstname: {
      type: String,
      required: true,
    },
    lastname: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    phone: {
      type: String,
      required: true,
      unique: true,
    },
    address: {
      type: String,
    },
    password: {
      type: String,
      required: true,
    },
    agencyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Agency",
    },
    preferences: {
      budget: { type: Number },
      preferredCountries: {
        type: [
          {
            name: { type: String },
            code: { type: String },
          },
        ],
      },
      intendedMajor: { type: String },
      levelOfStudy: {
        type: String,
        enum: ["bachelors", "masters", "doctorate"],
      },
    },
  },
  {
    timestamps: true,
  },
  {
    // Define the toJSON option
    toJSON: {
      transform: function (doc, ret) {
        // Exclude sensitive information like the password
        delete ret.password;
      },
      versionKey: false, // Exclude the version key, "__v"
    },
  }
);

const Student = mongoose.model("Student", StudentSchema);

module.exports = Student;
