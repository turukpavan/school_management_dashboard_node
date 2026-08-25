const Joi = require("joi");

const createClassSchema = Joi.object({
    name: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required()
        .messages({
            "string.empty": "Class name is required",
            "string.min": "Class name must be at least 2 characters",
            "string.max": "Class name cannot exceed 100 characters",
            "any.required": "Class name is required"
        }),

    school_id: Joi.number()
        .integer()
        .positive()
        .required()
        .messages({
            "number.base": "School is required",
            "number.integer": "School ID must be a valid integer",
            "number.positive": "School ID must be valid",
            "any.required": "School is required"
        })
});


const updateClassSchema = Joi.object({
    name: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required()
        .messages({
            "string.empty": "Class name is required",
            "string.min": "Class name must be at least 2 characters",
            "string.max": "Class name cannot exceed 100 characters",
            "any.required": "Class name is required"
        }),

    school_id: Joi.number()
        .integer()
        .positive()
        .required()
        .messages({
            "number.base": "School is required",
            "number.integer": "School ID must be a valid integer",
            "number.positive": "School ID must be valid",
            "any.required": "School is required"
        })
});


module.exports = {
    createClassSchema,
    updateClassSchema
};