const Joi = require("joi");

const loginSchema = Joi.object({

    email: Joi.string()
        .email()
        .required()
        .messages({
            "string.email": "Please enter a valid email",
            "any.required": "Email is required",
            "string.empty": "Email is required"
        }),

    password: Joi.string()
        .min(6)
        .required()
        .messages({
            "string.min":
                "Password must be at least 6 characters",

            "any.required":
                "Password is required",

            "string.empty":
                "Password is required"
        })

});


module.exports = {
    loginSchema
};