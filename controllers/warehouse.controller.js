const mongoose = require("mongoose")
const { Warehouse } = require("../model/warehouseSchema")
const { Inventory } = require("../model/inventorySchema")
const { warehouseValidationSchema, updateWarehouseValidationSchema } = require("../validation/warehouseValidation")

const createWarehouse = async (req, res) => {
    try {
        const { error, value } = warehouseValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        const { name, city, address, phone_number } = value
        const record = new Warehouse({
            name,
            city,
            address,
            phone_number,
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

const getWarehouses = async (req, res) => {
    try {
        const records = await Warehouse.find({})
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

const getWarehouseById = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const record = await Warehouse.findById(id)
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Ombor topilmadi",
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

const updateWarehouse = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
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
            return res.status(404).json({
                success: false,
                message: "Ombor topilmadi",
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

const deleteWarehouse = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        if (await Inventory.findOne({ warehouse_id: id }).select("_id")) {
            return res.status(409).json({
                success: false,
                message: "Ombor boshqa yozuvga bog'langan",
            })
        }

        const record = await Warehouse.findByIdAndDelete(id)
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Ombor topilmadi",
            })
        }

        return res.json({

            success: true,

            message: "Ombor o'chirildi",

        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Ichki server xatosi",
        })
    }
}

const searchWarehouse = async (req, res) => {
    try {
        const { query } = req.query
        if (typeof query !== "string" || !query.trim() || query.trim().length > 120) {
            return res.status(400).json({
                success: false,
                message: "Qidiruv matni noto‘g‘ri",
            })
        }

        const pattern = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

        const records = await Warehouse.find({
            $or: [
                { name: { $regex: pattern, $options: "i" } },
                { city: { $regex: pattern, $options: "i" } },
                { address: { $regex: pattern, $options: "i" } },
                { phone_number: { $regex: pattern, $options: "i" } },
            ],
        })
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

module.exports = {
    createWarehouse,
    getWarehouses,
    getWarehouseById,
    updateWarehouse,
    deleteWarehouse,
    searchWarehouse,
}
