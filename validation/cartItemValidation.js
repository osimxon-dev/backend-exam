const Joi = require("joi")

const cartItemValidationSchema = Joi.object({
    product_id: Joi.string().hex().length(24).required(),
    quantity: Joi.number().integer().min(1).max(2147483647),
}).required()

const updateCartItemValidationSchema = Joi.object({
    product_id: Joi.string().hex().length(24),
    quantity: Joi.number().integer().min(1).max(2147483647),
}).min(1).required()

module.exports = {
    cartItemValidationSchema,
    updateCartItemValidationSchema,
}
