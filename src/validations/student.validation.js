const Joi = require("joi");

const createStudentSchema = Joi.object({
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

    first_name: Joi.string()
        .trim()
        .min(2)
        .max(50)
        .required()
        .messages({
            "string.empty": "First name is required",
            "string.min": "First name must be at least 2 characters",
            "string.max": "First name cannot exceed 50 characters",
            "any.required": "First name is required"
        }),

    last_name: Joi.string()
        .trim()
        .min(2)
        .max(50)
        .required()
        .messages({
            "string.empty": "Last name is required",
            "string.min": "Last name must be at least 2 characters",
            "string.max": "Last name cannot exceed 50 characters",
            "any.required": "Last name is required"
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
        .max(500)
        .optional()
        .allow("")
        .messages({
            "string.max": "Address cannot exceed 500 characters"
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


const updateStudentSchema = Joi.object({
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

    first_name: Joi.string()
        .trim()
        .min(2)
        .max(50)
        .required()
        .messages({
            "string.empty": "First name is required",
            "string.min": "First name must be at least 2 characters",
            "string.max": "First name cannot exceed 50 characters",
            "any.required": "First name is required"
        }),

    last_name: Joi.string()
        .trim()
        .min(2)
        .max(50)
        .required()
        .messages({
            "string.empty": "Last name is required",
            "string.min": "Last name must be at least 2 characters",
            "string.max": "Last name cannot exceed 50 characters",
            "any.required": "Last name is required"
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
        .max(500)
        .optional()
        .allow("")
        .messages({
            "string.max": "Address cannot exceed 500 characters"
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
    createStudentSchema,
    updateStudentSchema
};