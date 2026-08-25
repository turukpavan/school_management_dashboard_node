const Joi = require("joi");

const createTeacherSchema = Joi.object({
    school_id: Joi.number()
        .integer()
        .positive()
        .required()
        .messages({
            "number.base": "School is required",
            "number.integer": "School ID must be a valid integer",
            "number.positive": "School ID must be valid",
            "any.required": "School is required"
        }),

    name: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required()
        .messages({
            "string.empty": "Teacher name is required",
            "string.min": "Teacher name must be at least 2 characters",
            "string.max": "Teacher name cannot exceed 100 characters",
            "any.required": "Teacher name is required"
        }),

    email: Joi.string()
        .trim()
        .email()
        .max(150)
        .required()
        .messages({
            "string.empty": "Email is required",
            "string.email": "Please enter a valid email address",
            "string.max": "Email cannot exceed 150 characters",
            "any.required": "Email is required"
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

    phone: Joi.string()
        .trim()
        .pattern(/^[0-9]{10}$/)
        .required()
        .messages({
            "string.empty": "Phone number is required",
            "string.pattern.base": "Phone number must be exactly 10 digits",
            "any.required": "Phone number is required"
        })
});


const updateTeacherSchema = Joi.object({
    school_id: Joi.number()
        .integer()
        .positive()
        .required()
        .messages({
            "number.base": "School is required",
            "number.integer": "School ID must be a valid integer",
            "number.positive": "School ID must be valid",
            "any.required": "School is required"
        }),

    name: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required()
        .messages({
            "string.empty": "Teacher name is required",
            "string.min": "Teacher name must be at least 2 characters",
            "string.max": "Teacher name cannot exceed 100 characters",
            "any.required": "Teacher name is required"
        }),

    email: Joi.string()
        .trim()
        .email()
        .max(150)
        .required()
        .messages({
            "string.empty": "Email is required",
            "string.email": "Please enter a valid email address",
            "string.max": "Email cannot exceed 150 characters",
            "any.required": "Email is required"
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

    phone: Joi.string()
        .trim()
        .pattern(/^[0-9]{10}$/)
        .required()
        .messages({
            "string.empty": "Phone number is required",
            "string.pattern.base": "Phone number must be exactly 10 digits",
            "any.required": "Phone number is required"
        })
});


module.exports = {
    createTeacherSchema,
    updateTeacherSchema
};