const Joi = require("joi")

const orderItemValidationSchema = Joi.object({
    order_id: Joi.string().hex().length(24).required(),
    product_id: Joi.string().hex().length(24).required(),
    quantity: Joi.number().integer().min(1).max(2147483647).required(),
    unit_price: Joi.number().min(0).max(9999999999.99).required(),
}).required()

const updateOrderItemValidationSchema = Joi.object({
    order_id: Joi.string().hex().length(24),
    product_id: Joi.string().hex().length(24),
    quantity: Joi.number().integer().min(1).max(2147483647),
    unit_price: Joi.number().min(0).max(9999999999.99),
}).min(1).required()

module.exports = {
    orderItemValidationSchema,
    updateOrderItemValidationSchema,
}
