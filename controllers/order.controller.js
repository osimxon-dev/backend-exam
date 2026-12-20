const mongoose = require("mongoose")
const { Order } = require("../model/orderSchema")
const { Address } = require("../model/addressSchema")
const { Coupon } = require("../model/couponSchema")
const { OrderItem } = require("../model/orderItemSchema")
const { Payment } = require("../model/paymentSchema")
const { orderValidationSchema, updateOrderValidationSchema } = require("../validation/orderValidation")

const createOrder = async (req, res, next) => {
    try {
        const { error, value } = orderValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.address_id && !(await Address.findOne({ _id: value.address_id, user_id: req.user._id }).select("_id"))) {
            return res.status(400).json({ success: false, message: "Manzil topilmadi" })
        }

        if (value.coupon_id && !(await Coupon.findById(value.coupon_id).select("_id"))) {
            return res.status(400).json({ success: false, message: "Kupon topilmadi" })
        }

        const record = new Order({ ...value, user_id: req.user._id })
        await record.save()
        return res.status(201).json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const getOrders = async (req, res, next) => {
    try {
        const records = await Order.find({ user_id: req.user._id })
            .populate("user_id", "first_name last_name")
            .populate("address_id")
            .populate("coupon_id")
        return res.json({ success: true, innerData: records })
    } catch (error) {
        next(error)
    }
}

const getOrderById = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const record = await Order.findOne({ _id: id, user_id: req.user._id })
            .populate("user_id", "first_name last_name")
            .populate("address_id")
            .populate("coupon_id")
        if (!record) {
            return res.status(404).json({ success: false, message: "Buyurtma topilmadi" })
        }

        return res.json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const updateOrder = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const { error, value } = updateOrderValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.address_id && !(await Address.findOne({ _id: value.address_id, user_id: req.user._id }).select("_id"))) {
            return res.status(400).json({ success: false, message: "Manzil topilmadi" })
        }

        if (value.coupon_id && !(await Coupon.findById(value.coupon_id).select("_id"))) {
            return res.status(400).json({ success: false, message: "Kupon topilmadi" })
        }

        const record = await Order.findOneAndUpdate(
            { _id: id, user_id: req.user._id },
            value,
            { returnDocument: "after", runValidators: true }
        )
            .populate("user_id", "first_name last_name")
            .populate("address_id")
            .populate("coupon_id")
        if (!record) {
            return res.status(404).json({ success: false, message: "Buyurtma topilmadi" })
        }

        return res.json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const deleteOrder = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        if (!(await Order.findOne({ _id: id, user_id: req.user._id }).select("_id"))) {
            return res.status(404).json({ success: false, message: "Buyurtma topilmadi" })
        }

        if (await OrderItem.findOne({ order_id: id }).select("_id") || await Payment.findOne({ order_id: id }).select("_id")) {
            return res.status(409).json({ success: false, message: "Buyurtma boshqa yozuvga bog'langan" })
        }

        const record = await Order.findOneAndDelete({ _id: id, user_id: req.user._id })
        if (!record) {
            return res.status(404).json({ success: false, message: "Buyurtma topilmadi" })
        }

        return res.json({ success: true, message: "Buyurtma o'chirildi" })
    } catch (error) {
        next(error)
    }
}

module.exports = { createOrder, getOrders, getOrderById, updateOrder, deleteOrder }
