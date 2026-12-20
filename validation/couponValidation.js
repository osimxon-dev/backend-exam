const Joi = require("joi")

const date = Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).custom((value, helpers) => {
    const parsed = new Date(value)
    if (Number.isNaN(parsed.getTime()) || !parsed.toISOString().startsWith(value)) {
        return helpers.error("string.isoDate")
    }
    return value
})

const couponFields = {
    code: Joi.string().trim().max(30),
    discount_percent: Joi.number().integer().min(0).max(100),
    valid_from: date,
    valid_to: date,
    usage_limit: Joi.number().integer().min(0).max(2147483647).allow(null),
    is_active: Joi.boolean(),
}

const couponValidationSchema = Joi.object({
    ...couponFields,
    code: couponFields.code.required(),
    discount_percent: couponFields.discount_percent.required(),
    valid_from: couponFields.valid_from.required(),
    valid_to: couponFields.valid_to.required(),
}).required()

const updateCouponValidationSchema = Joi.object(couponFields).min(1).required()

module.exports = { couponValidationSchema, updateCouponValidationSchema }
