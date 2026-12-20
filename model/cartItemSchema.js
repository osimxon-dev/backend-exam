const { Schema, model } = require("mongoose")
const { Product } = require("./productSchema")
const { User } = require("./userSchema")

const cartItemSchema = new Schema({
    user_id: { type: Schema.Types.ObjectId, ref: User, required: true },
    product_id: { type: Schema.Types.ObjectId, ref: Product, required: true },
    quantity: { type: Number, required: true, min: 1, max: 2147483647, validate: Number.isInteger, default: 1 },
    added_at: { type: Date, required: true, default: Date.now },
})

cartItemSchema.index({ user_id: 1, product_id: 1 }, { unique: true })

const CartItem = model("cartItem", cartItemSchema, "cart_items")
module.exports = { CartItem }
