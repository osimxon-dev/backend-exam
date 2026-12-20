const { Schema, model } = require("mongoose")

const brandSchema = new Schema({
    name: { type: String, required: true, unique: true, trim: true, maxlength: 80 },
    country: { type: String, trim: true, maxlength: 60, default: null },
    website: { type: String, trim: true, maxlength: 120, default: null },
})

const Brand = model("brand", brandSchema)
module.exports = { Brand }
