const axios = require("axios");
const Prediction = require("../models/predictionModel");

const predictTraffic = async (req, res) => {
  try {
    const { time, day, weather, vehicleCount } = req.body;

    const mlResponse = await axios.post(
      "http://127.0.0.1:8000/predict",
      {
        time: Number(time),
        day: Number(day),
        weather: Number(weather),
        vehicleCount: Number(vehicleCount),
      }
    );

    const congestion = mlResponse.data.congestion;

    let accidentRisk = "Low";

    if (Number(weather) === 2 && Number(vehicleCount) > 200) {
      accidentRisk = "High";
    } else if (Number(vehicleCount) > 100) {
      accidentRisk = "Medium";
    }

    let suggestedRoute;

    if (congestion === "High") {
      suggestedRoute = "Route B";
    } else if (congestion === "Medium") {
      suggestedRoute = "Route C";
    } else {
      suggestedRoute = "Route A";
    }

    const prediction = await Prediction.create({
      time: Number(time),
      day: Number(day),
      weather: Number(weather),
      vehicleCount: Number(vehicleCount),
      congestion,
      accidentRisk,
    });

    res.status(201).json({
      ...prediction.toObject(),
      suggestedRoute,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const getAllPredictions = async (req, res) => {
  try {
    const predictions = await Prediction.find().sort({
      createdAt: -1,
    });

    res.json(predictions);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  predictTraffic,
  getAllPredictions,
};