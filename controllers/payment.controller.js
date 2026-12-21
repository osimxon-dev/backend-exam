const mongoose = require("mongoose")
const { Payment } = require("../model/paymentSchema")
const { Order } = require("../model/orderSchema")
const { paymentValidationSchema, updatePaymentValidationSchema } = require("../validation/paymentValidation")

const createPayment = async (req, res) => {
    try {
        const { error, value } = paymentValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.order_id && !(await Order.findOne({ _id: value.order_id, user_id: req.user._id }).select("_id"))) {
            return res.status(400).json({
                success: false,
                message: "Buyurtma topilmadi",
            })
        }

        const { order_id, amount, method, status, transaction_code, paid_at } = value
        const record = new Payment({
            order_id,
            amount,
            method,
            status,
            transaction_code,
            paid_at,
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

const getPayments = async (req, res) => {
    try {
        const orders = await Order.find({ user_id: req.user._id }).select("_id")
        const records = await Payment.find({ order_id: { $in: orders.map(order => order._id) } })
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

const getPaymentById = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const orders = await Order.find({ user_id: req.user._id }).select("_id")
        const record = await Payment.findOne({ _id: id, order_id: { $in: orders.map(order => order._id) } })
            .populate("order_id")
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "To‘lov topilmadi",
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

const updatePayment = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const { error, value } = updatePaymentValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.order_id && !(await Order.findOne({ _id: value.order_id, user_id: req.user._id }).select("_id"))) {
            return res.status(400).json({
                success: false,
                message: "Buyurtma topilmadi",
            })
        }

        const orders = await Order.find({ user_id: req.user._id }).select("_id")
        const record = await Payment.findOneAndUpdate(
            { _id: id, order_id: { $in: orders.map(order => order._id) } },
            value,
            { returnDocument: "after", runValidators: true }
        )
            .populate("order_id")
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "To‘lov topilmadi",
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

const deletePayment = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const orders = await Order.find({ user_id: req.user._id }).select("_id")
        const record = await Payment.findOneAndDelete({ _id: id, order_id: { $in: orders.map(order => order._id) } })
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "To‘lov topilmadi",
            })
        }

        return res.json({

            success: true,

            message: "To‘lov o'chirildi",

        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Ichki server xatosi",
        })
    }
}

const searchPayment = async (req, res) => {
    try {
        const { query } = req.query
        if (typeof query !== "string" || !query.trim() || query.trim().length > 120) {
            return res.status(400).json({
                success: false,
                message: "Qidiruv matni noto‘g‘ri",
            })
        }

        const pattern = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

        const matches = [
            { method: { $regex: pattern, $options: "i" } },
            { status: { $regex: pattern, $options: "i" } },
            { transaction_code: { $regex: pattern, $options: "i" } },
        ]
        if (mongoose.Types.ObjectId.isValid(query.trim())) {
            const id = query.trim()
            matches.push({ _id: id }, { order_id: id })
        }

        const orders = await Order.find({ user_id: req.user._id }).select("_id")
        const records = await Payment.find({ order_id: { $in: orders.map(order => order._id) }, $or: matches })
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
    createPayment,
    getPayments,
    getPaymentById,
    updatePayment,
    deletePayment,
    searchPayment,
}
