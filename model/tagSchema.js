const { Schema, model } = require("mongoose")

const tagSchema = new Schema({
    name: { type: String, required: true, unique: true, trim: true, maxlength: 50 },
})

const Tag = model("tag", tagSchema)
module.exports = { Tag }
