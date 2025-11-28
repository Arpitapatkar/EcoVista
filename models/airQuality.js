const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// const AirQualitySchema = new Schema({
//   city: String,
//   aqi: Number,
//   pollutants: Schema.Types.Mixed, // store pollutant values dynamically
//   timestamp: {
//     type: Date,
//     default: Date.now
//   }
// });

const pollutionSchema = new mongoose.Schema({
  area: { type: String, required: true },
  co2: { type: Number, required: true }, // CO2 in kg
  aqi: Number,
  pm25: Number,
  pm10: Number,
  no2: Number,
  o3: Number,
});

module.exports = mongoose.model("AirQuality", pollutionSchema );
