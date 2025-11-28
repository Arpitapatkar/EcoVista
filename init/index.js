 const mongoose = require("mongoose");
 const initData = require("./data.js");
 const AirQuality = require("../models/airQuality.js");

  const MONGO_URL = 'mongodb://127.0.0.1:27017/ecovista';
 main()
 .then(() => {
     console.log("conneted to DB");
     initDB();
 })
 .catch((err) => {
     console.log(err);
 });
 
 async function main() {
     await mongoose.connect(MONGO_URL);
 }


const initDB = async () =>{
    await AirQuality.insertMany(initData.data);
    console.log("data was initialised");
}