const mongoose = require("mongoose")
const { OrderItem } = require("../model/orderItemSchema")
const { Product } = require("../model/productSchema")
const { Order } = require("../model/orderSchema")
const { orderItemValidationSchema, updateOrderItemValidationSchema } = require("../validation/orderItemValidation")

const createOrderItem = async (req, res, next) => {
    try {
        const { error, value } = orderItemValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.product_id && !(await Product.findById(value.product_id).select("_id"))) {
            return res.status(400).json({ success: false, message: "Mahsulot topilmadi" })
        }

        if (value.order_id && !(await Order.findOne({ _id: value.order_id, user_id: req.user._id }).select("_id"))) {
            return res.status(400).json({ success: false, message: "Buyurtma topilmadi" })
        }

        const record = new OrderItem(value)
        await record.save()
        return res.status(201).json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const getOrderItems = async (req, res, next) => {
    try {
        const orders = await Order.find({ user_id: req.user._id }).select("_id")
        const records = await OrderItem.find({ order_id: { $in: orders.map(order => order._id) } })
            .populate("product_id")
            .populate("order_id")
        return res.json({ success: true, innerData: records })
    } catch (error) {
        next(error)
    }
}

const getOrderItemById = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const orders = await Order.find({ user_id: req.user._id }).select("_id")
        const record = await OrderItem.findOne({ _id: id, order_id: { $in: orders.map(order => order._id) } })
            .populate("product_id")
            .populate("order_id")
        if (!record) {
            return res.status(404).json({ success: false, message: "Buyurtma bandi topilmadi" })
        }

        return res.json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const updateOrderItem = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const { error, value } = updateOrderItemValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.product_id && !(await Product.findById(value.product_id).select("_id"))) {
            return res.status(400).json({ success: false, message: "Mahsulot topilmadi" })
        }

        if (value.order_id && !(await Order.findOne({ _id: value.order_id, user_id: req.user._id }).select("_id"))) {
            return res.status(400).json({ success: false, message: "Buyurtma topilmadi" })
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
            return res.status(404).json({ success: false, message: "Buyurtma bandi topilmadi" })
        }

        return res.json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const deleteOrderItem = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const orders = await Order.find({ user_id: req.user._id }).select("_id")
        const record = await OrderItem.findOneAndDelete({ _id: id, order_id: { $in: orders.map(order => order._id) } })
        if (!record) {
            return res.status(404).json({ success: false, message: "Buyurtma bandi topilmadi" })
        }

        return res.json({ success: true, message: "Buyurtma bandi o'chirildi" })
    } catch (error) {
        next(error)
    }
}

module.exports = { createOrderItem, getOrderItems, getOrderItemById, updateOrderItem, deleteOrderItem }
