const Joi = require("joi")

const money = Joi.alternatives().try(
    Joi.string().pattern(/^\d{1,10}(\.\d{1,2})?$/),
    Joi.number().strict().min(0).max(9999999999.99).precision(2),
)

const paymentFields = {
    order_id: Joi.string().hex().length(24),
    amount: money,
    method: Joi.string().trim().max(20),
    status: Joi.string().trim().max(20),
    transaction_code: Joi.string().trim().max(64).allow(null),
    paid_at: Joi.date().iso().allow(null),
}

const paymentValidationSchema = Joi.object({
    ...paymentFields,
    order_id: paymentFields.order_id.required(),
    amount: paymentFields.amount.required(),
    method: paymentFields.method.required(),
}).required()

const updatePaymentValidationSchema = Joi.object(paymentFields).min(1).required()

module.exports = { paymentValidationSchema, updatePaymentValidationSchema }
