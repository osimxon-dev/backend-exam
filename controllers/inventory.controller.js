const { isObjectIdOrHexString } = require("mongoose")
const { Inventory } = require("../model/inventorySchema")
const { Product } = require("../model/productSchema")
const { Warehouse } = require("../model/warehouseSchema")
const { inventoryValidationSchema, updateInventoryValidationSchema } = require("../validation/inventoryValidation")

const createInventory = async (req, res, next) => {
    try {
        const { error, value } = inventoryValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.product_id && !(await Product.exists({ _id: value.product_id }))) {
            return res.status(400).json({ success: false, message: "Mahsulot topilmadi" })
        }

        if (value.warehouse_id && !(await Warehouse.exists({ _id: value.warehouse_id }))) {
            return res.status(400).json({ success: false, message: "Ombor topilmadi" })
        }

        const record = new Inventory(value)
        await record.save()
        return res.status(201).json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const getInventory = async (req, res, next) => {
    try {
        const records = await Inventory.find({})
            .populate("product_id")
            .populate("warehouse_id")
        return res.json({ success: true, innerData: records })
    } catch (error) {
        next(error)
    }
}

const getInventoryById = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!isObjectIdOrHexString(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const record = await Inventory.findOne({ _id: id })
            .populate("product_id")
            .populate("warehouse_id")
        if (!record) {
            return res.status(404).json({ success: false, message: "Ombor qoldig‘i topilmadi" })
        }

        return res.json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const updateInventory = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!isObjectIdOrHexString(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const { error, value } = updateInventoryValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.product_id && !(await Product.exists({ _id: value.product_id }))) {
            return res.status(400).json({ success: false, message: "Mahsulot topilmadi" })
        }

        if (value.warehouse_id && !(await Warehouse.exists({ _id: value.warehouse_id }))) {
            return res.status(400).json({ success: false, message: "Ombor topilmadi" })
        }

        const record = await Inventory.findOneAndUpdate(
            { _id: id },
            { ...value, updated_at: new Date() },
            { returnDocument: "after", runValidators: true }
        )
            .populate("product_id")
            .populate("warehouse_id")
        if (!record) {
            return res.status(404).json({ success: false, message: "Ombor qoldig‘i topilmadi" })
        }

        return res.json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const deleteInventory = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!isObjectIdOrHexString(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const record = await Inventory.findOneAndDelete({ _id: id })
        if (!record) {
            return res.status(404).json({ success: false, message: "Ombor qoldig‘i topilmadi" })
        }

        return res.json({ success: true, message: "Ombor qoldig‘i o'chirildi" })
    } catch (error) {
        next(error)
    }
}

module.exports = { createInventory, getInventory, getInventoryById, updateInventory, deleteInventory }
