const mongoose = require("mongoose")
const { OrderItem } = require("../model/orderItemSchema")
const { Product } = require("../model/productSchema")
const { Order } = require("../model/orderSchema")
const { orderItemValidationSchema, updateOrderItemValidationSchema } = require("../validation/orderItemValidation")

const createOrderItem = async (req, res) => {
    try {
        const { error, value } = orderItemValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.product_id && !(await Product.findById(value.product_id).select("_id"))) {
            return res.status(400).json({
                success: false,
                message: "Mahsulot topilmadi",
            })
        }

        if (value.order_id && !(await Order.findOne({ _id: value.order_id, user_id: req.user._id }).select("_id"))) {
            return res.status(400).json({
                success: false,
                message: "Buyurtma topilmadi",
            })
        }

        const { order_id, product_id, quantity, unit_price } = value
        const record = new OrderItem({
            order_id,
            product_id,
            quantity,
            unit_price,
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

const getOrderItems = async (req, res) => {
    try {
        const orders = await Order.find({ user_id: req.user._id }).select("_id")
        const records = await OrderItem.find({ order_id: { $in: orders.map(order => order._id) } })
            .populate("product_id")
            .populate("order_id")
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

const getOrderItemById = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const orders = await Order.find({ user_id: req.user._id }).select("_id")
        const record = await OrderItem.findOne({ _id: id, order_id: { $in: orders.map(order => order._id) } })
            .populate("product_id")
            .populate("order_id")
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Buyurtma bandi topilmadi",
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

const updateOrderItem = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const { error, value } = updateOrderItemValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.product_id && !(await Product.findById(value.product_id).select("_id"))) {
            return res.status(400).json({
                success: false,
                message: "Mahsulot topilmadi",
            })
        }

        if (value.order_id && !(await Order.findOne({ _id: value.order_id, user_id: req.user._id }).select("_id"))) {
            return res.status(400).json({
                success: false,
                message: "Buyurtma topilmadi",
            })
        }

        const orders = await Order.find({ user_id: req.user._id }).select("_id")
        const record = await OrderItem.findOneAndUpdate(
            { _id: id, order_id: { $in: orders.map(order => order._id) } },
            value,
            { returnDocument: "after", runValidators: true }
        )
            .populate("product_id")
            .populate("order_id")
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Buyurtma bandi topilmadi",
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

const deleteOrderItem = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const orders = await Order.find({ user_id: req.user._id }).select("_id")
        const record = await OrderItem.findOneAndDelete({ _id: id, order_id: { $in: orders.map(order => order._id) } })
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Buyurtma bandi topilmadi",
            })
        }

        return res.json({

            success: true,

            message: "Buyurtma bandi o'chirildi",

        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Ichki server xatosi",
        })
    }
}

const searchOrderItem = async (req, res) => {
    try {
        const { query } = req.query
        if (typeof query !== "string" || !query.trim() || query.trim().length > 120) {
            return res.status(400).json({
                success: false,
                message: "Qidiruv matni noto‘g‘ri",
            })
        }

        const matches = []
        if (mongoose.Types.ObjectId.isValid(query.trim())) {
            const id = query.trim()
            matches.push({ _id: id }, { order_id: id }, { product_id: id })
        }
        if (matches.length === 0) {
            return res.json({
                success: true,
                innerData: [],
            })
        }

        const orders = await Order.find({ user_id: req.user._id }).select("_id")
        const records = await OrderItem.find({ order_id: { $in: orders.map(order => order._id) }, $or: matches })
            .populate("product_id")
            .populate("order_id")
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
    createOrderItem,
    getOrderItems,
    getOrderItemById,
    updateOrderItem,
    deleteOrderItem,
    searchOrderItem,
}
