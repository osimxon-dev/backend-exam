const Joi = require("joi")

const cartItemFields = {
    product_id: Joi.string().hex().length(24),
    quantity: Joi.number().integer().min(1).max(2147483647),
}

const cartItemValidationSchema = Joi.object({
    ...cartItemFields,
    product_id: cartItemFields.product_id.required(),
}).required()

const updateCartItemValidationSchema = Joi.object(cartItemFields).min(1).required()

module.exports = { cartItemValidationSchema, updateCartItemValidationSchema }
