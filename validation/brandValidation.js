const Joi = require("joi")

const brandValidationSchema = Joi.object({
    name: Joi.string().trim().max(80).required(),
    country: Joi.string().trim().max(60).allow(null),
    website: Joi.string().trim().max(120).uri({ scheme: ["http", "https"] }).allow(null),
}).required()

const updateBrandValidationSchema = Joi.object({
    name: Joi.string().trim().max(80),
    country: Joi.string().trim().max(60).allow(null),
    website: Joi.string().trim().max(120).uri({ scheme: ["http", "https"] }).allow(null),
}).min(1).required()

module.exports = {
    brandValidationSchema,
    updateBrandValidationSchema,
}
