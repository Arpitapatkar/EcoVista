const mongoose = require("mongoose");
const AirQuality = require("./models/airQuality")
const indorePollutionData = [
  {
    place: "Chhoti Gwaltoli",
    pollutionLevel: "Severe",
    pollutants: {
      co2: 410,   // ppm
      o2: 20.1,   // %
      no2: 78     // µg/m³
    },
    aqi: 404,
    pm25: 255,
    pm10: 380,
    humidity: "42%",
    mainCause: "Dense traffic, firecrackers, poor dispersion"
  },
  {
    place: "Vijay Nagar (Major Road Corridor)",
    pollutionLevel: "Poor",
    pollutants: {
      co2: 390,
      o2: 20.5,
      no2: 65
    },
    aqi: 185,
    pm25: 120,
    pm10: 220,
    humidity: "46%",
    mainCause: "Vehicular emissions, road dust"
  },
  {
    place: "Bhawarkua (Residential + Construction)",
    pollutionLevel: "Moderate",
    pollutants: {
      co2: 370,
      o2: 20.7,
      no2: 58
    },
    aqi: 160,
    pm25: 95,
    pm10: 190,
    humidity: "48%",
    mainCause: "Construction dust, biomass burning"
  },
  {
    place: "Sanwer Road Industrial Area",
    pollutionLevel: "Very Poor",
    pollutants: {
      co2: 450,
      o2: 19.8,
      no2: 90
    },
    aqi: 245,
    pm25: 155,
    pm10: 320,
    humidity: "39%",
    mainCause: "Industrial emissions and untreated discharge"
  },
  {
    place: "Palda (near Kanh River)",
    pollutionLevel: "Poor",
    pollutants: {
      co2: 400,
      o2: 20.3,
      no2: 72
    },
    aqi: 190,
    pm25: 115,
    pm10: 240,
    humidity: "50%",
    mainCause: "Sewage + industrial wastewater, dust"
  },
  {
    place: "New Palasia (Mixed Commercial)",
    pollutionLevel: "Moderate",
    pollutants: {
      co2: 365,
      o2: 20.8,
      no2: 54
    },
    aqi: 120,
    pm25: 70,
    pm10: 150,
    humidity: "55%",
    mainCause: "Traffic congestion, small-scale construction"
  },
  {
    place: "Rau (Suburban/Outskirts)",
    pollutionLevel: "Satisfactory",
    pollutants: {
      co2: 340,
      o2: 21.0,
      no2: 40
    },
    aqi: 95,
    pm25: 45,
    pm10: 110,
    humidity: "60%",
    mainCause: "Cleaner air, fewer emissions"
  }
];

module.exports = { data: indorePollutionData };
