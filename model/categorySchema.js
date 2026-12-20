const { Schema, model } = require("mongoose")

const categorySchema = new Schema({
    _id: { type: Number, required: true, min: 1, max: 2147483647, validate: Number.isInteger },
    parent_id: { type: Number, ref: "category", default: null },
    name: { type: String, required: true, trim: true, maxlength: 80 },
    slug: { type: String, required: true, unique: true, trim: true, maxlength: 80 },
})

const Category = model("category", categorySchema)
module.exports = { Category }
