const Joi = require("joi")

const addressFields = {
    city: Joi.string().trim().max(60),
    district: Joi.string().trim().max(60).allow(null),
    street: Joi.string().trim().max(120),
    house_number: Joi.string().trim().max(10).allow(null),
    postal_code: Joi.string().trim().max(10).allow(null),
    is_default: Joi.boolean(),
}

const addressValidationSchema = Joi.object({
    ...addressFields,
    city: addressFields.city.required(),
    street: addressFields.street.required(),
    is_default: addressFields.is_default.required(),
}).required()

const updateAddressValidationSchema = Joi.object(addressFields).min(1).required()

module.exports = { addressValidationSchema, updateAddressValidationSchema }
