const Joi = require("joi")

const inventoryValidationSchema = Joi.object({
    product_id: Joi.string().hex().length(24).required(),
    warehouse_id: Joi.string().hex().length(24).required(),
    quantity: Joi.number().integer().min(0).max(2147483647).required(),
}).required()

const updateInventoryValidationSchema = Joi.object({
    product_id: Joi.string().hex().length(24),
    warehouse_id: Joi.string().hex().length(24),
    quantity: Joi.number().integer().min(0).max(2147483647),
}).min(1).required()

module.exports = {
    inventoryValidationSchema,
    updateInventoryValidationSchema,
}
