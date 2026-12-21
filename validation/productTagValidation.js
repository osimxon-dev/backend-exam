const Joi = require("joi")

const productTagValidationSchema = Joi.object({
    product_id: Joi.string().hex().length(24).required(),
    tag_id: Joi.string().hex().length(24).required(),
}).required()

const updateProductTagValidationSchema = Joi.object({
    product_id: Joi.string().hex().length(24),
    tag_id: Joi.string().hex().length(24),
}).min(1).required()

module.exports = {
    productTagValidationSchema,
    updateProductTagValidationSchema,
}
