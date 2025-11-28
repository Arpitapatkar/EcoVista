// vanshika
const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
// const bcrypt = require("bcrypt");


//signup
router.get("/signup" , (req,res) =>{
  res.render("users/signup.ejs");
});

//post signup
router.post("/signup", async(req,res,next) =>{
  try{
  let {username , email, password } = req.body;
  const newUser = new User ({email,username});
  const registeredUser = await User.register(newUser,password);
  console.log(registeredUser);

    req.login(registeredUser , (err) =>{
      if(err){
         return next(err);
      }
       req.flash("success" ,"Registered successfully");
    res.redirect("/pollutions");
    });
  }
     catch(e){
       console.error("Signup error:", e);
       req.flash("error",e.message);
       res.redirect("/signup");
    }
});


//login
router.get("/login" , (req,res) =>{
  res.render("users/login.ejs");
});


//post login
router.post("/login" , 
  passport.authenticate("local" , {
        failureRedirect: '/login' , 
        failureFlash: true
    }),async(req,res) =>{
   req.flash("success" , "welcome back ! you are logged in ");
   let redirectUrl = res.locals.redirectUrl || "/pollutions";
   res.redirect(redirectUrl);
});


//logout
router.get("/logout" ,(req,res) =>{
   req.logout((err) => {
      if(err){
       return next(err);
      }
      req.flash("success" , "successfully logged out");
      res.redirect("/pollutions");
   });
});

module.exports = router;
