const Joi = require("joi")

const productTagFields = {
    product_id: Joi.string().hex().length(24),
    tag_id: Joi.string().hex().length(24),
}

const productTagValidationSchema = Joi.object({
    ...productTagFields,
    product_id: productTagFields.product_id.required(),
    tag_id: productTagFields.tag_id.required(),
}).required()

const updateProductTagValidationSchema = Joi.object(productTagFields).min(1).required()

module.exports = { productTagValidationSchema, updateProductTagValidationSchema }
