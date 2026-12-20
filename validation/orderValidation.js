const Joi = require("joi")

const money = Joi.alternatives().try(
    Joi.string().pattern(/^\d{1,10}(\.\d{1,2})?$/),
    Joi.number().strict().min(0).max(9999999999.99).precision(2),
)

const orderFields = {
    address_id: Joi.string().hex().length(24),
    coupon_id: Joi.string().hex().length(24).allow(null),
    status: Joi.string().trim().max(20),
    total_amount: money,
    delivered_at: Joi.date().iso().allow(null),
}

const orderValidationSchema = Joi.object({
    ...orderFields,
    address_id: orderFields.address_id.required(),
    total_amount: orderFields.total_amount.required(),
}).required()

const updateOrderValidationSchema = Joi.object(orderFields).min(1).required()

module.exports = { orderValidationSchema, updateOrderValidationSchema }
