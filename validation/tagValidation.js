const Joi = require("joi")

const tagValidationSchema = Joi.object({
    name: Joi.string().trim().max(50).required(),
}).required()

const updateTagValidationSchema = Joi.object({
    name: Joi.string().trim().max(50),
}).min(1).required()

module.exports = {
    tagValidationSchema,
    updateTagValidationSchema,
}
