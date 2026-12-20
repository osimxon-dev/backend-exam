const { Schema, model } = require("mongoose")
const { Product } = require("./productSchema")
const { Warehouse } = require("./warehouseSchema")

const inventorySchema = new Schema({
    product_id: { type: Schema.Types.ObjectId, ref: Product, required: true },
    warehouse_id: { type: Schema.Types.ObjectId, ref: Warehouse, required: true },
    quantity: { type: Number, required: true, min: 0, max: 2147483647, validate: Number.isInteger },
    updated_at: { type: Date, required: true, default: Date.now },
})

inventorySchema.index({ product_id: 1, warehouse_id: 1 }, { unique: true })

const Inventory = model("inventory", inventorySchema, "inventory")
module.exports = { Inventory }
