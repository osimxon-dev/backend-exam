const { Schema, model } = require("mongoose")

const warehouseSchema = new Schema({
    name: { type: String, required: true, trim: true, maxlength: 80 },
    city: { type: String, required: true, trim: true, maxlength: 60 },
    address: { type: String, trim: true, maxlength: 150, default: null },
    phone_number: { type: String, trim: true, maxlength: 20, default: null },
})

const Warehouse = model("warehouse", warehouseSchema)
module.exports = { Warehouse }
