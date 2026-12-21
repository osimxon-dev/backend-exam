const mongoose = require("mongoose")
const { CartItem } = require("../model/cartItemSchema")
const { Product } = require("../model/productSchema")
const { cartItemValidationSchema, updateCartItemValidationSchema } = require("../validation/cartItemValidation")

const createCartItem = async (req, res) => {
    try {
        const { error, value } = cartItemValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.product_id && !(await Product.findById(value.product_id).select("_id"))) {
            return res.status(400).json({
                success: false,
                message: "Mahsulot topilmadi",
            })
        }

        const { product_id, quantity } = value
        const record = new CartItem({
            user_id: req.user._id,
            product_id,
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

const getCartItems = async (req, res) => {
    try {
        const records = await CartItem.find({ user_id: req.user._id })
            .populate("product_id")
            .populate("user_id", "first_name last_name")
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

const getCartItemById = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const record = await CartItem.findOne({ _id: id, user_id: req.user._id })
            .populate("product_id")
            .populate("user_id", "first_name last_name")
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Savat yozuvi topilmadi",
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

const updateCartItem = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const { error, value } = updateCartItemValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.product_id && !(await Product.findById(value.product_id).select("_id"))) {
            return res.status(400).json({
                success: false,
                message: "Mahsulot topilmadi",
            })
        }

        const record = await CartItem.findOneAndUpdate(
            { _id: id, user_id: req.user._id },
            value,
            { returnDocument: "after", runValidators: true }
        )
            .populate("product_id")
            .populate("user_id", "first_name last_name")
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Savat yozuvi topilmadi",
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

const deleteCartItem = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const record = await CartItem.findOneAndDelete({ _id: id, user_id: req.user._id })
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Savat yozuvi topilmadi",
            })
        }

        return res.json({

            success: true,

            message: "Savat yozuvi o'chirildi",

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
    createCartItem,
    getCartItems,
    getCartItemById,
    updateCartItem,
    deleteCartItem,
}
