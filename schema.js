const joi  = require("joi");

const feedbackSchema = joi.object({
    name: joi.string()
    .required().min(3).max(60)
    .messages({
        "string.empty" : "Name cannot be empty",
        "String.min" : "Name must be at least 3 characters long."
    }),

    email :joi.string()
     .email()
     .required()
     .messages({
      "string.email": "Please enter a valid email address.",
      "any.required": "Email is required."
     }),

     message: joi.string()
    .max(1000)
    .required()
    .messages({
      "string.empty": "Feedback message cannot be empty.",
      "string.min": "Feedback must be at least 10 characters long.",
    })

});

module.exports = { feedbackSchema };