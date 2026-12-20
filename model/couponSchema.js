const { Schema, model } = require("mongoose")

const couponSchema = new Schema({
    code: { type: String, required: true, unique: true, trim: true, maxlength: 30 },
    discount_percent: { type: Number, required: true, min: 0, max: 100, validate: Number.isInteger },
    valid_from: { type: String, required: true },
    valid_to: { type: String, required: true },
    usage_limit: { type: Number, min: 0, max: 2147483647, validate: value => value === null || Number.isInteger(value), default: null },
    is_active: { type: Boolean, required: true, default: true },
})

const Coupon = model("coupon", couponSchema)
module.exports = { Coupon }
