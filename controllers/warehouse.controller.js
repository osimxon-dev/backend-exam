const mongoose = require("mongoose")
const { Warehouse } = require("../model/warehouseSchema")
const { Inventory } = require("../model/inventorySchema")
const { warehouseValidationSchema, updateWarehouseValidationSchema } = require("../validation/warehouseValidation")

const createWarehouse = async (req, res, next) => {
    try {
        const { error, value } = warehouseValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        const record = new Warehouse(value)
        await record.save()
        return res.status(201).json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const getWarehouses = async (req, res, next) => {
    try {
        const records = await Warehouse.find({})
        return res.json({ success: true, innerData: records })
    } catch (error) {
        next(error)
    }
}

const getWarehouseById = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const record = await Warehouse.findById(id)
        if (!record) {
            return res.status(404).json({ success: false, message: "Ombor topilmadi" })
        }

        return res.json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const updateWarehouse = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const { error, value } = updateWarehouseValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        const record = await Warehouse.findByIdAndUpdate(
            id,
            value,
            { returnDocument: "after", runValidators: true }
        )
        if (!record) {
            return res.status(404).json({ success: false, message: "Ombor topilmadi" })
        }

        return res.json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const deleteWarehouse = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        if (await Inventory.findOne({ warehouse_id: id }).select("_id")) {
            return res.status(409).json({ success: false, message: "Ombor boshqa yozuvga bog'langan" })
        }

        const record = await Warehouse.findByIdAndDelete(id)
        if (!record) {
            return res.status(404).json({ success: false, message: "Ombor topilmadi" })
        }

        return res.json({ success: true, message: "Ombor o'chirildi" })
    } catch (error) {
        next(error)
    }
}

module.exports = { createWarehouse, getWarehouses, getWarehouseById, updateWarehouse, deleteWarehouse }
