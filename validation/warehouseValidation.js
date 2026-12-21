const Joi = require("joi")

const warehouseValidationSchema = Joi.object({
    name: Joi.string().trim().max(80).required(),
    city: Joi.string().trim().max(60).required(),
    address: Joi.string().trim().max(150).allow(null),
    phone_number: Joi.string().trim().max(20).allow(null),
}).required()

const updateWarehouseValidationSchema = Joi.object({
    name: Joi.string().trim().max(80),
    city: Joi.string().trim().max(60),
    address: Joi.string().trim().max(150).allow(null),
    phone_number: Joi.string().trim().max(20).allow(null),
}).min(1).required()

module.exports = {
    warehouseValidationSchema,
    updateWarehouseValidationSchema,
}
