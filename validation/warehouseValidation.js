const Joi = require("joi")

const warehouseFields = {
    name: Joi.string().trim().max(80),
    city: Joi.string().trim().max(60),
    address: Joi.string().trim().max(150).allow(null),
    phone_number: Joi.string().trim().max(20).allow(null),
}

const warehouseValidationSchema = Joi.object({
    ...warehouseFields,
    name: warehouseFields.name.required(),
    city: warehouseFields.city.required(),
}).required()

const updateWarehouseValidationSchema = Joi.object(warehouseFields).min(1).required()

module.exports = { warehouseValidationSchema, updateWarehouseValidationSchema }
