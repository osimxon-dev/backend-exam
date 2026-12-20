const mongoose = require("mongoose")
const { Payment } = require("../model/paymentSchema")
const { Order } = require("../model/orderSchema")
const { paymentValidationSchema, updatePaymentValidationSchema } = require("../validation/paymentValidation")

const createPayment = async (req, res, next) => {
    try {
        const { error, value } = paymentValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.order_id && !(await Order.findOne({ _id: value.order_id, user_id: req.user._id }).select("_id"))) {
            return res.status(400).json({ success: false, message: "Buyurtma topilmadi" })
        }

        const record = new Payment(value)
        await record.save()
        return res.status(201).json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const getPayments = async (req, res, next) => {
    try {
        const orders = await Order.find({ user_id: req.user._id }).select("_id")
        const records = await Payment.find({ order_id: { $in: orders.map(order => order._id) } })
            .populate("order_id")
        return res.json({ success: true, innerData: records })
    } catch (error) {
        next(error)
    }
}

const getPaymentById = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const orders = await Order.find({ user_id: req.user._id }).select("_id")
        const record = await Payment.findOne({ _id: id, order_id: { $in: orders.map(order => order._id) } })
            .populate("order_id")
        if (!record) {
            return res.status(404).json({ success: false, message: "To‘lov topilmadi" })
        }

        return res.json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const updatePayment = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const { error, value } = updatePaymentValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.order_id && !(await Order.findOne({ _id: value.order_id, user_id: req.user._id }).select("_id"))) {
            return res.status(400).json({ success: false, message: "Buyurtma topilmadi" })
        }

        const orders = await Order.find({ user_id: req.user._id }).select("_id")
        const record = await Payment.findOneAndUpdate(
            { _id: id, order_id: { $in: orders.map(order => order._id) } },
            value,
            { returnDocument: "after", runValidators: true }
        )
            .populate("order_id")
        if (!record) {
            return res.status(404).json({ success: false, message: "To‘lov topilmadi" })
        }

        return res.json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const deletePayment = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const orders = await Order.find({ user_id: req.user._id }).select("_id")
        const record = await Payment.findOneAndDelete({ _id: id, order_id: { $in: orders.map(order => order._id) } })
        if (!record) {
            return res.status(404).json({ success: false, message: "To‘lov topilmadi" })
        }

        return res.json({ success: true, message: "To‘lov o'chirildi" })
    } catch (error) {
        next(error)
    }
}

module.exports = { createPayment, getPayments, getPaymentById, updatePayment, deletePayment }
