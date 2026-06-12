const mongoose = require("mongoose");

const predictionSchema = new mongoose.Schema(
  {
    time: {
      type: Number,
      required: true,
    },

    day: {
      type: Number,
      required: true,
    },

    weather: {
      type: Number,
      required: true,
    },

    vehicleCount: {
      type: Number,
      required: true,
    },

    congestion: {
      type: String,
      required: true,
    },

    accidentRisk: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Prediction", predictionSchema);