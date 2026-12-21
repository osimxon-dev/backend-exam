const { Schema, model } = require("mongoose")
const { Brand } = require("./brandSchema")
const { Category } = require("./categorySchema")

const productSchema = new Schema({
    category_id: { type: Number, ref: Category, required: true, min: 1, max: 2147483647, validate: Number.isInteger },
    brand_id: { type: Schema.Types.ObjectId, ref: Brand, default: null },
    name: { type: String, required: true, trim: true, maxlength: 150 },
    description: { type: String, default: null },
    price: { type: Number, required: true },
    discount_percent: { type: Number, required: true, min: 0, max: 100, validate: Number.isInteger },
    is_active: { type: Boolean, required: true, default: true },
    created_at: { type: Date, required: true, default: Date.now },
})

const Product = model("product", productSchema)
module.exports = { Product }
