const Joi = require("joi");

const createSubjectSchema = Joi.object({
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
            "string.empty": "Subject name is required",
            "string.min": "Subject name must be at least 2 characters",
            "string.max": "Subject name cannot exceed 100 characters",
            "any.required": "Subject name is required"
        })
});


const updateSubjectSchema = Joi.object({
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
            "string.empty": "Subject name is required",
            "string.min": "Subject name must be at least 2 characters",
            "string.max": "Subject name cannot exceed 100 characters",
            "any.required": "Subject name is required"
        })
});


module.exports = {
    createSubjectSchema,
    updateSubjectSchema
};