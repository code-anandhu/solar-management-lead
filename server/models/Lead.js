const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
  {
    full_name: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    property_type: {
      type: String,
      enum: ["Residential", "Commercial", "Industrial"],
    },

    system_size: {
      type: Number,
      min: 1,
      max: 100,
    },

    source: {
      type: String,
      enum: ["Website", "Referral", "Walk-in", "Social Media"],
    },

    status: {
      type: String,
      default: "New Lead",
      enum: [
        "New Lead",
        "Contacted",
        "Site Visit Scheduled",
        "Proposal Sent",
        "Won",
        "Lost",
      ],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Lead", leadSchema);