const mongoose = require("mongoose")
const { Inventory } = require("../model/inventorySchema")
const { Product } = require("../model/productSchema")
const { Warehouse } = require("../model/warehouseSchema")
const { inventoryValidationSchema, updateInventoryValidationSchema } = require("../validation/inventoryValidation")

const createInventory = async (req, res) => {
    try {
        const { error, value } = inventoryValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.product_id && !(await Product.findById(value.product_id).select("_id"))) {
            return res.status(400).json({
                success: false,
                message: "Mahsulot topilmadi",
            })
        }

        if (value.warehouse_id && !(await Warehouse.findById(value.warehouse_id).select("_id"))) {
            return res.status(400).json({
                success: false,
                message: "Ombor topilmadi",
            })
        }

        const { product_id, warehouse_id, quantity } = value
        const record = new Inventory({
            product_id,
            warehouse_id,
            quantity,
        })
        await record.save()
        return res.status(201).json({
            success: true,
            data: record,
        })
    } catch (error) {
        console.log(error)
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Bu qiymat allaqachon mavjud",
            })
        }
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "So‘rov ma’lumotlari noto‘g‘ri",
            })
        }
        return res.status(500).json({
            success: false,
            message: "Ichki server xatosi",
        })
    }
}

const getInventory = async (req, res) => {
    try {
        const records = await Inventory.find({})
            .populate("product_id")
            .populate("warehouse_id")
        return res.json({
            success: true,
            innerData: records,
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Ichki server xatosi",
        })
    }
}

const getInventoryById = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const record = await Inventory.findById(id)
            .populate("product_id")
            .populate("warehouse_id")
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Ombor qoldig‘i topilmadi",
            })
        }

        return res.json({

            success: true,

            data: record,

        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Ichki server xatosi",
        })
    }
}

const updateInventory = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const { error, value } = updateInventoryValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.product_id && !(await Product.findById(value.product_id).select("_id"))) {
            return res.status(400).json({
                success: false,
                message: "Mahsulot topilmadi",
            })
        }

        if (value.warehouse_id && !(await Warehouse.findById(value.warehouse_id).select("_id"))) {
            return res.status(400).json({
                success: false,
                message: "Ombor topilmadi",
            })
        }

        const record = await Inventory.findByIdAndUpdate(
            id,
            { ...value, updated_at: new Date() },
            { returnDocument: "after", runValidators: true }
        )
            .populate("product_id")
            .populate("warehouse_id")
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Ombor qoldig‘i topilmadi",
            })
        }

        return res.json({

            success: true,

            data: record,

        })
    } catch (error) {
        console.log(error)
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Bu qiymat allaqachon mavjud",
            })
        }
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "So‘rov ma’lumotlari noto‘g‘ri",
            })
        }
        return res.status(500).json({
            success: false,
            message: "Ichki server xatosi",
        })
    }
}

const deleteInventory = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const record = await Inventory.findByIdAndDelete(id)
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Ombor qoldig‘i topilmadi",
            })
        }

        return res.json({

            success: true,

            message: "Ombor qoldig‘i o'chirildi",

        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Ichki server xatosi",
        })
    }
}

module.exports = {
    createInventory,
    getInventory,
    getInventoryById,
    updateInventory,
    deleteInventory,
}
