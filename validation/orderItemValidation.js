const Joi = require("joi")

const money = Joi.alternatives().try(
    Joi.string().pattern(/^\d{1,10}(\.\d{1,2})?$/),
    Joi.number().strict().min(0).max(9999999999.99).precision(2),
)

const orderItemFields = {
    order_id: Joi.string().hex().length(24),
    product_id: Joi.string().hex().length(24),
    quantity: Joi.number().integer().min(1).max(2147483647),
    unit_price: money,
}

const orderItemValidationSchema = Joi.object({
    ...orderItemFields,
    order_id: orderItemFields.order_id.required(),
    product_id: orderItemFields.product_id.required(),
    quantity: orderItemFields.quantity.required(),
    unit_price: orderItemFields.unit_price.required(),
}).required()

const updateOrderItemValidationSchema = Joi.object(orderItemFields).min(1).required()

module.exports = { orderItemValidationSchema, updateOrderItemValidationSchema }
