const { Schema, model } = require("mongoose")
const { Product } = require("./productSchema")
const { User } = require("./userSchema")

const reviewSchema = new Schema({
    user_id: { type: Schema.Types.ObjectId, ref: User, required: true },
    product_id: { type: Schema.Types.ObjectId, ref: Product, required: true },
    rating: { type: Number, required: true, min: 1, max: 5, validate: Number.isInteger },
    comment: { type: String, default: null },
    created_at: { type: Date, required: true, default: Date.now },
})

const Review = model("review", reviewSchema)
module.exports = { Review }
