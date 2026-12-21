const Joi = require("joi")

const reviewValidationSchema = Joi.object({
    product_id: Joi.string().hex().length(24).required(),
    rating: Joi.number().integer().min(1).max(5).required(),
    comment: Joi.string().allow("").allow(null),
}).required()

const updateReviewValidationSchema = Joi.object({
    product_id: Joi.string().hex().length(24),
    rating: Joi.number().integer().min(1).max(5),
    comment: Joi.string().allow("").allow(null),
}).min(1).required()

module.exports = {
    reviewValidationSchema,
    updateReviewValidationSchema,
}
