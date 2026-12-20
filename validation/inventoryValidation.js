const Joi = require("joi")

const inventoryFields = {
    product_id: Joi.string().hex().length(24),
    warehouse_id: Joi.string().hex().length(24),
    quantity: Joi.number().integer().min(0).max(2147483647),
}

const inventoryValidationSchema = Joi.object({
    ...inventoryFields,
    product_id: inventoryFields.product_id.required(),
    warehouse_id: inventoryFields.warehouse_id.required(),
    quantity: inventoryFields.quantity.required(),
}).required()

const updateInventoryValidationSchema = Joi.object(inventoryFields).min(1).required()

module.exports = { inventoryValidationSchema, updateInventoryValidationSchema }
