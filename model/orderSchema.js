const { Schema, model } = require("mongoose")
const { User } = require("./userSchema")
const { Address } = require("./addressSchema")
const { Coupon } = require("./couponSchema")

const orderSchema = new Schema({
    user_id: { type: Schema.Types.ObjectId, ref: User, required: true },
    address_id: { type: Schema.Types.ObjectId, ref: Address, required: true },
    coupon_id: { type: Schema.Types.ObjectId, ref: Coupon, default: null },
    status: { type: String, required: true, trim: true, maxlength: 20, default: "new" },
    total_amount: { type: Number, required: true },
    ordered_at: { type: Date, required: true, default: Date.now },
    delivered_at: { type: Date, default: null },
})

const Order = model("order", orderSchema)
module.exports = { Order }
