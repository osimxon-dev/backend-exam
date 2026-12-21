const Joi = require("joi")

const productValidationSchema = Joi.object({
    category_id: Joi.number().integer().min(1).max(2147483647).required(),
    brand_id: Joi.string().hex().length(24).allow(null),
    name: Joi.string().trim().max(150).required(),
    description: Joi.string().allow("", null),
    price: Joi.number().min(0).max(9999999999.99).required(),
    discount_percent: Joi.number().integer().min(0).max(100).required(),
    is_active: Joi.boolean(),
}).required()

const updateProductValidationSchema = Joi.object({
    category_id: Joi.number().integer().min(1).max(2147483647),
    brand_id: Joi.string().hex().length(24).allow(null),
    name: Joi.string().trim().max(150),
    description: Joi.string().allow("", null),
    price: Joi.number().min(0).max(9999999999.99),
    discount_percent: Joi.number().integer().min(0).max(100),
    is_active: Joi.boolean(),
}).min(1).required()

module.exports = {
    productValidationSchema,
    updateProductValidationSchema,
}
