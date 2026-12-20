const { Schema, model } = require("mongoose")

const userSchema = new Schema({
    first_name: { type: String, required: true, trim: true, maxlength: 50 },
    last_name: { type: String, required: true, trim: true, maxlength: 50 },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        maxlength: 120,
        index: {
            name: "email_unique_string",
            unique: true,
            partialFilterExpression: { email: { $type: "string" } },
        },
    },
    phone_number: { type: String, trim: true, maxlength: 20, default: null },
    password_hash: { type: String, required: true, select: false, maxlength: 255 },
    birth_date: { type: String, default: null },
    is_active: { type: Boolean, required: true, default: true },
    created_at: { type: Date, required: true, default: Date.now },
})

const User = model("user", userSchema)
module.exports = { User }
