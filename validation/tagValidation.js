const Joi = require("joi")

const tagFields = {
    name: Joi.string().trim().max(50),
}

const tagValidationSchema = Joi.object({
    ...tagFields,
    name: tagFields.name.required(),
}).required()

const updateTagValidationSchema = Joi.object(tagFields).min(1).required()

module.exports = { tagValidationSchema, updateTagValidationSchema }
