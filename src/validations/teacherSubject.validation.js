const Joi = require("joi");

const createTeacherSubjectSchema = Joi.object({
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


const updateTeacherSubjectSchema = Joi.object({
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
    createTeacherSubjectSchema,
    updateTeacherSubjectSchema
};