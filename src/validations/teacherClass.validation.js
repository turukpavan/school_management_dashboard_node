const Joi = require("joi");

const createTeacherClassSchema = Joi.object({
    teacher_id: Joi.number()
        .integer()
        .positive()
        .required()
        .messages({
            "number.base": "Teacher is required",
            "number.integer": "Teacher ID must be a valid integer",
            "number.positive": "Teacher ID must be valid",
            "any.required": "Teacher is required"
        }),

    class_id: Joi.number()
        .integer()
        .positive()
        .required()
        .messages({
            "number.base": "Class is required",
            "number.integer": "Class ID must be a valid integer",
            "number.positive": "Class ID must be valid",
            "any.required": "Class is required"
        })
});


const updateTeacherClassSchema = Joi.object({
    teacher_id: Joi.number()
        .integer()
        .positive()
        .required()
        .messages({
            "number.base": "Teacher is required",
            "number.integer": "Teacher ID must be a valid integer",
            "number.positive": "Teacher ID must be valid",
            "any.required": "Teacher is required"
        }),

    class_id: Joi.number()
        .integer()
        .positive()
        .required()
        .messages({
            "number.base": "Class is required",
            "number.integer": "Class ID must be a valid integer",
            "number.positive": "Class ID must be valid",
            "any.required": "Class is required"
        })
});


module.exports = {
    createTeacherClassSchema,
    updateTeacherClassSchema
};