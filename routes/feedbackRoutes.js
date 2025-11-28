const express = require("express");
const router = express.Router();
const Feedback = require("../models/Feedback.js");
const passport = require("passport");
const { feedbackSchema } = require("../schema");



// // Show feedback form
router.get("/feedback", (req, res) => {
  res.render("pollutions/feedback", { message: null });
});

// Handle feedback submission
router.post("/feedback", async (req, res) => {
  try {
const { error } = feedbackSchema.validate(req.body, { abortEarly: false });
    if (error) {
      const errorMessages = error.details.map((err) => err.message);
      req.flash("error", errorMessages.join(", "));
      return res.render("pollutions/feedback", {
        message: ` Validation Error: ${errorMessages.join(", ")}`,
        
      });
    }

    const { name, email, message } = req.body;
    await Feedback.create({ name, email, message });
    res.render("pollutions/thankYou", { redirectUrl: "/pollutions/feedbacks" });
  } catch (error) {
    console.error(error);
    req.flash("error", "Error submitting feedback. Please try again.");
    res.render("pollutions/feedback", { message: "Error submitting feedback. Please try again." });
  }
});

// View all feedbacks
router.get("/feedbacks", async (req, res) => {
  try{
    const query = req.query.q || "";
    const searchFilter = query
      ? {
          $or: [
            { name: { $regex: query, $options: "i" } },
            { email: { $regex: query, $options: "i" } },
            { message: { $regex: query, $options: "i" } },
          ]
        }
      : {};
      const feedbacks = await Feedback.find().sort({ createdAt: -1 });
  res.render("pollutions/feedbacks", { feedbacks });
  }
  catch (error) {
    console.error(error);
    res.send("Error loading feedbacks.");
  }
});




//DELETE feedback
router.delete("/feedbacks/:id", async (req, res) => {
  try {
    await Feedback.findByIdAndDelete(req.params.id);
    req.flash("success", "Feedback deleted successfully!");
    res.redirect("/pollutions/feedbacks");
  } catch (error) {
    console.error(error);
    req.flash("error", "Error deleting feedback. Try again.");
    res.redirect("/pollutions/feedbacks");
  }
});

module.exports = router;
