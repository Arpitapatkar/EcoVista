const express = require("express");
const app = express();
const mongoose = require("mongoose");
const expressLayouts = require("express-ejs-layouts");
const path = require("path");
const axios = require("axios");
const Feedback = require("./models/Feedback");
const wrapAsync =require("./utils/wrapAsync.js");
const methodOverride = require("method-override");
const session = require("express-session");
const flash = require("connect-flash");
const User = require("./models/user.js");
const passport = require("passport");
const LocalStrategy = require("passport-local");


 //requireing routes
const userRouter = require("./routes/userRoutes.js");
const userFeedback = require("./routes/feedbackRoutes.js");
const userPollution = require("./routes/pollutionRoute.js");

const { data: indorePollutionData } = require("./data/indorePollutionData");

// MongoDB & API setup
const MONGO_URL = "mongodb://127.0.0.1:27017/ecovista";
const WAQI_API_KEY = "WMCmlohRSa5smP9VKvWc54Mlor63E6Ag2e8zd959";

// Connect to MongoDB
mongoose.connect(MONGO_URL)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error("DB connection error:", err));


// Static files
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use("/images", express.static(path.join(__dirname, "images")));
app.use(expressLayouts);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.set("layout", "pollutions/layouts/boilerplate");


const sessionOptions = {         //arpita
    secret:"mySecretcode",
    resave : false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now() + 7*24*60*60*1000,
        maxAge:7*24*60*60*1000,  
        httpOnly:true,   
    },
};

//flash and session
app.use(session(sessionOptions));
app.use(flash());  

//authentication
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

// use static serialize and deserialize of model for passport session support
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


//local variables
app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
   res.locals.currUser = req.user;
  next();
});

app.use("/", userRouter); //vanshika 
app.use("/pollutions" , userFeedback);
app.use("/" , userPollution);


// Home route
app.get("/", (req, res) => {
  res.send("Hi, I am Pollution Server");
});



// Start server
const PORT = 8080;
app.listen(PORT, () => {
  console.log(`Server is listening on http://localhost:${PORT}`);
});
