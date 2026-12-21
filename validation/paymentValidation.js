const Joi = require("joi")

const paymentValidationSchema = Joi.object({
    order_id: Joi.string().hex().length(24).required(),
    amount: Joi.number().min(0).max(9999999999.99).required(),
    method: Joi.string().trim().max(20).required(),
    status: Joi.string().trim().max(20),
    transaction_code: Joi.string().trim().max(64).allow(null),
    paid_at: Joi.date().iso().allow(null),
}).required()

const updatePaymentValidationSchema = Joi.object({
    order_id: Joi.string().hex().length(24),
    amount: Joi.number().min(0).max(9999999999.99),
    method: Joi.string().trim().max(20),
    status: Joi.string().trim().max(20),
    transaction_code: Joi.string().trim().max(64).allow(null),
    paid_at: Joi.date().iso().allow(null),
}).min(1).required()

module.exports = {
    paymentValidationSchema,
    updatePaymentValidationSchema,
}
