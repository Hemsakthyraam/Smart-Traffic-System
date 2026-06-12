const express = require("express");

const {
  getAllPredictions,
  predictTraffic,
} = require("../controllers/trafficController");

const router = express.Router();

router.post("/predict", predictTraffic);
router.get("/", getAllPredictions);

module.exports = router;