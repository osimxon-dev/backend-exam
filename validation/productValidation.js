const Joi = require("joi")

const productFields = {
    category_id: Joi.number().integer().min(1).max(2147483647),
    brand_id: Joi.string().hex().length(24).allow(null),
    name: Joi.string().trim().max(150),
    description: Joi.string().allow("", null),
    price: Joi.alternatives().try(
        Joi.string().pattern(/^\d{1,10}(\.\d{1,2})?$/),
        Joi.number().strict().min(0).max(9999999999.99).precision(2),
    ),
    discount_percent: Joi.number().integer().min(0).max(100),
    is_active: Joi.boolean(),
}

const productValidationSchema = Joi.object({
    ...productFields,
    category_id: productFields.category_id.required(),
    name: productFields.name.required(),
    price: productFields.price.required(),
    discount_percent: productFields.discount_percent.required(),
}).required()

const updateProductValidationSchema = Joi.object(productFields).min(1).required()

module.exports = { productValidationSchema, updateProductValidationSchema }
