const { Schema, model } = require("mongoose")
const { Product } = require("./productSchema")
const { Order } = require("./orderSchema")

const orderItemSchema = new Schema({
    order_id: { type: Schema.Types.ObjectId, ref: Order, required: true },
    product_id: { type: Schema.Types.ObjectId, ref: Product, required: true },
    quantity: { type: Number, required: true, min: 1, max: 2147483647, validate: Number.isInteger },
    unit_price: { type: Number, required: true },
})

const OrderItem = model("orderItem", orderItemSchema, "order_items")
module.exports = { OrderItem }
