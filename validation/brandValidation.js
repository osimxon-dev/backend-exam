const Joi = require("joi")

const brandFields = {
    name: Joi.string().trim().max(80),
    country: Joi.string().trim().max(60).allow(null),
    website: Joi.string().trim().max(120).uri({ scheme: ["http", "https"] }).allow(null),
}

const brandValidationSchema = Joi.object({
    ...brandFields,
    name: brandFields.name.required(),
}).required()

const updateBrandValidationSchema = Joi.object(brandFields).min(1).required()

module.exports = { brandValidationSchema, updateBrandValidationSchema }
