const Joi = require("joi");

const createSchoolSchema = Joi.object({
    name: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required()
        .messages({
            "string.empty": "School name is required",
            "string.min": "School name must be at least 2 characters",
            "string.max": "School name cannot exceed 100 characters",
            "any.required": "School name is required"
        }),

    address: Joi.string()
        .trim()
        .min(5)
        .max(500)
        .required()
        .messages({
            "string.empty": "Address is required",
            "string.min": "Address must be at least 5 characters",
            "string.max": "Address cannot exceed 500 characters",
            "any.required": "Address is required"
        }),

    email: Joi.string()
        .trim()
        .email()
        .max(150)
        .optional()
        .allow("")
        .messages({
            "string.email": "Please enter a valid email address",
            "string.max": "Email cannot exceed 150 characters"
        }),

    phone: Joi.string()
        .trim()
        .pattern(/^[0-9]{10}$/)
        .optional()
        .allow("")
        .messages({
            "string.pattern.base": "Phone number must be exactly 10 digits"
        })
});


const updateSchoolSchema = Joi.object({
    name: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required()
        .messages({
            "string.empty": "School name is required",
            "string.min": "School name must be at least 2 characters",
            "string.max": "School name cannot exceed 100 characters",
            "any.required": "School name is required"
        }),

    address: Joi.string()
        .trim()
        .min(5)
        .max(500)
        .required()
        .messages({
            "string.empty": "Address is required",
            "string.min": "Address must be at least 5 characters",
            "string.max": "Address cannot exceed 500 characters",
            "any.required": "Address is required"
        }),

    email: Joi.string()
        .trim()
        .email()
        .max(150)
        .optional()
        .allow("")
        .messages({
            "string.email": "Please enter a valid email address",
            "string.max": "Email cannot exceed 150 characters"
        }),

    phone: Joi.string()
        .trim()
        .pattern(/^[0-9]{10}$/)
        .optional()
        .allow("")
        .messages({
            "string.pattern.base": "Phone number must be exactly 10 digits"
        })
});


module.exports = {
    createSchoolSchema,
    updateSchoolSchema
};