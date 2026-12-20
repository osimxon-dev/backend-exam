const Joi = require("joi")

const reviewFields = {
    product_id: Joi.string().hex().length(24),
    rating: Joi.number().integer().min(1).max(5),
    comment: Joi.string().allow("").allow(null),
}

const reviewValidationSchema = Joi.object({
    ...reviewFields,
    product_id: reviewFields.product_id.required(),
    rating: reviewFields.rating.required(),
}).required()

const updateReviewValidationSchema = Joi.object(reviewFields).min(1).required()

module.exports = { reviewValidationSchema, updateReviewValidationSchema }
