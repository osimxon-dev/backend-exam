const Joi = require("joi")

const date = Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/)

const couponValidationSchema = Joi.object({
    code: Joi.string().trim().max(30).required(),
    discount_percent: Joi.number().integer().min(0).max(100).required(),
    valid_from: date.required(),
    valid_to: date.required(),
    usage_limit: Joi.number().integer().min(0).max(2147483647).allow(null),
    is_active: Joi.boolean(),
}).required()

const updateCouponValidationSchema = Joi.object({
    code: Joi.string().trim().max(30),
    discount_percent: Joi.number().integer().min(0).max(100),
    valid_from: date,
    valid_to: date,
    usage_limit: Joi.number().integer().min(0).max(2147483647).allow(null),
    is_active: Joi.boolean(),
}).min(1).required()

module.exports = {
    couponValidationSchema,
    updateCouponValidationSchema,
}
