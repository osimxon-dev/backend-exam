const Joi = require("joi")

const orderValidationSchema = Joi.object({
    address_id: Joi.string().hex().length(24).required(),
    coupon_id: Joi.string().hex().length(24).allow(null),
    status: Joi.string().trim().max(20),
    total_amount: Joi.number().min(0).max(9999999999.99).required(),
    delivered_at: Joi.date().iso().allow(null),
}).required()

const updateOrderValidationSchema = Joi.object({
    address_id: Joi.string().hex().length(24),
    coupon_id: Joi.string().hex().length(24).allow(null),
    status: Joi.string().trim().max(20),
    total_amount: Joi.number().min(0).max(9999999999.99),
    delivered_at: Joi.date().iso().allow(null),
}).min(1).required()

module.exports = {
    orderValidationSchema,
    updateOrderValidationSchema,
}
