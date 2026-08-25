const Joi = require("joi");

const createsubjectClassSchema = Joi.object({
    class_id: Joi.number()
        .integer()
        .positive()
        .required()
        .messages({
            "number.base": "Class is required",
            "number.integer": "Class ID must be a valid integer",
            "number.positive": "Class ID must be valid",
            "any.required": "Class is required"
        }),

    subject_id: Joi.number()
        .integer()
        .positive()
        .required()
        .messages({
            "number.base": "Subject is required",
            "number.integer": "Subject ID must be a valid integer",
            "number.positive": "Subject ID must be valid",
            "any.required": "Subject is required"
        })
});

const updatesubjectClassSchema = Joi.object({
    class_id: Joi.number()
        .integer()
        .positive()
        .required()
        .messages({
            "number.base": "Class is required",
            "number.integer": "Class ID must be a valid integer",
            "number.positive": "Class ID must be valid",
            "any.required": "Class is required"
        }),

    subject_id: Joi.number()
        .integer()
        .positive()
        .required()
        .messages({
            "number.base": "Subject is required",
            "number.integer": "Subject ID must be a valid integer",
            "number.positive": "Subject ID must be valid",
            "any.required": "Subject is required"
        })
});

module.exports = {
    createsubjectClassSchema,
    updatesubjectClassSchema
};