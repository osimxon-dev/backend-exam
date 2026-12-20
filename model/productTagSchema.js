const { Schema, model } = require("mongoose")
const { Tag } = require("./tagSchema")
const { Product } = require("./productSchema")

const productTagSchema = new Schema({
    product_id: { type: Schema.Types.ObjectId, ref: Product, required: true },
    tag_id: { type: Schema.Types.ObjectId, ref: Tag, required: true },
})

productTagSchema.index({ product_id: 1, tag_id: 1 }, { unique: true })

const ProductTag = model("productTag", productTagSchema, "product_tags")
module.exports = { ProductTag }
