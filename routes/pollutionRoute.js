const express = require("express");
const router = express.Router();

const { data: indorePollutionData } = require("../data/indorePollutionData");

// Pollution map route
router.get("/pollution", async (req, res) => {
  try {
    const lat = 22.7196;
    const lon = 75.8577;

    const response = await axios.get(
      `https://api.waqi.info/feed/geo:${lat};${lon}/?token=${WAQI_API_KEY}`
    );

    let liveData = [];

    if (response.data && response.data.status === "ok" && response.data.data) {
      liveData.push({
        place: "Indore (Live AQI)",
        lat,
        lon,
        aqi: response.data.data.aqi,
        pollutionLevel: "Live Data",
        pm25: response.data.data.iaqi.pm25?.v || 0,
        pm10: response.data.data.iaqi.pm10?.v || 0,
        pollutants: {
          co2:response.data.data.iaqi.co2?.v || 0,
          o2: response.data.data.iaqi.o2?.v || 0,
          no2: response.data.data.iaqi.no2?.v || 0
        },
        humidity: response.data.data.iaqi.h?.v + "%" || "N/A",
        mainCause: "Live AQI from WAQI API"
      });
    } else {
      liveData = indorePollutionData;
    }

    res.render("pollutions/map", {
      pollutionData: liveData.length ? liveData : indorePollutionData,
      city: "Indore"
    });
  } catch (error) {
    console.error("Error fetching pollution data:", error.message);
    res.render("pollutions/map", {
      pollutionData: indorePollutionData,
      city: "Indore"
    });
  }
});



// Optional index route
router.get("/pollutions", (req, res) => {
  res.render("pollutions/index");
});


//Tree Route
router.get("/pollutions/tree", (req, res) => {
const place = req.query.place;

  // if no place searched, just show the empty form
  if (!place) {
    return res.render("pollutions/tree", { result: null });
  }

  const foundPlace = indorePollutionData.find(
    p => p.place && p.place.toLowerCase() === place.toLowerCase()
  );

  if (!foundPlace) {
    return res.render("pollutions/tree", {
      result: { error: `No pollution data found for "${place}".` }
    });
  }

  const co2 = foundPlace.pollutants.co2;
  const co2Kg = co2 * 2.13;
  const treesRequired = Math.ceil(co2Kg / 21.77);

   //    Determine pollution level based on CO2 
  let airQuality = "";
  if (co2 <= 350) {
    airQuality = "Good 🌿";
  } else if (co2 <= 1000) {
    airQuality = "Moderate 🌤️";
  } else if (co2 <= 2000) {
    airQuality = "Poor 😷";
  } else {
    airQuality = "Hazardous ☠️";
  }


  res.render("pollutions/tree", {result: {
    place : foundPlace.place,
      co2,
      treesRequired,
      airQuality
  }
 });
});


module.exports = router;