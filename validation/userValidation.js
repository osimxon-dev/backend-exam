const Joi = require("joi")

const email = Joi.string().trim().lowercase().email({ tlds: false }).max(120)
const password = Joi.string().max(72, "utf8")
const userFields = {
    first_name: Joi.string().trim().max(50),
    last_name: Joi.string().trim().max(50),
    email,
    phone_number: Joi.string().trim().max(20).allow(null),
    birth_date: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).custom((value, helpers) => {
        const date = new Date(value)
        if (Number.isNaN(date.getTime()) || !date.toISOString().startsWith(value)) {
            return helpers.error("string.isoDate")
        }
        return value
    }).allow(null),
    password: password.min(8),
    is_active: Joi.boolean(),
}

const registerValidationSchema = Joi.object({
    ...userFields,
    first_name: userFields.first_name.required(),
    last_name: userFields.last_name.required(),
    email: email.required(),
    password: userFields.password.required(),
}).required()

const updateUserValidationSchema = Joi.object(userFields).min(1).required()

const loginValidationSchema = Joi.object({
    email: email.required(),
    password: password.required(),
}).required()

module.exports = { registerValidationSchema, updateUserValidationSchema, loginValidationSchema }
