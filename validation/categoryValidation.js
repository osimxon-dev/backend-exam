const Joi = require("joi")

const categoryValidationSchema = Joi.object({
    id: Joi.number().integer().min(1).max(2147483647).required(),
    parent_id: Joi.number().integer().min(1).max(2147483647).allow(null),
    name: Joi.string().trim().max(80).required(),
    slug: Joi.string().trim().max(80).required(),
}).required()

module.exports = { categoryValidationSchema }
