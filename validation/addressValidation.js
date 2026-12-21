const Joi = require("joi")

const addressValidationSchema = Joi.object({
    city: Joi.string().trim().max(60).required(),
    district: Joi.string().trim().max(60).allow(null),
    street: Joi.string().trim().max(120).required(),
    house_number: Joi.string().trim().max(10).allow(null),
    postal_code: Joi.string().trim().max(10).allow(null),
    is_default: Joi.boolean().required(),
}).required()

const updateAddressValidationSchema = Joi.object({
    city: Joi.string().trim().max(60),
    district: Joi.string().trim().max(60).allow(null),
    street: Joi.string().trim().max(120),
    house_number: Joi.string().trim().max(10).allow(null),
    postal_code: Joi.string().trim().max(10).allow(null),
    is_default: Joi.boolean(),
}).min(1).required()

const addressIdValidationSchema = Joi.string().hex().length(24).required()

module.exports = {
    addressIdValidationSchema,
    addressValidationSchema,
    updateAddressValidationSchema,
}
