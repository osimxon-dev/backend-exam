const { Schema, model } = require("mongoose")
const { User } = require("./userSchema")

const addressSchema = new Schema({
    user_id: { type: Schema.Types.ObjectId, ref: User, required: true },
    city: { type: String, required: true, trim: true, maxlength: 60 },
    district: { type: String, trim: true, maxlength: 60, default: null },
    street: { type: String, required: true, trim: true, maxlength: 120 },
    house_number: { type: String, trim: true, maxlength: 10, default: null },
    postal_code: { type: String, trim: true, maxlength: 10, default: null },
    is_default: { type: Boolean, required: true },
})

const Address = model("address", addressSchema)
module.exports = { Address }
