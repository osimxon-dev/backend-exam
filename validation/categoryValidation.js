const Joi = require("joi")

const categoryValidationSchema = Joi.object({
    id: Joi.number().integer().min(1).max(2147483647).required(),
    parent_id: Joi.number().integer().min(1).max(2147483647).allow(null),
    name: Joi.string().trim().max(80).required(),
    slug: Joi.string().trim().max(80).required(),
}).required()

const updateCategoryValidationSchema = Joi.object({
    parent_id: Joi.number().integer().min(1).max(2147483647).allow(null),
    name: Joi.string().trim().max(80),
    slug: Joi.string().trim().max(80),
}).min(1).required()

module.exports = {
    categoryValidationSchema,
    updateCategoryValidationSchema,
}
