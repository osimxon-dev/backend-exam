const mongoose = require("mongoose")
const { Address } = require("../model/addressSchema")
const { Order } = require("../model/orderSchema")
const { addressValidationSchema, updateAddressValidationSchema } = require("../validation/addressValidation")

const createAddress = async (req, res, next) => {
    try {
        const { error, value } = addressValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        const record = new Address({ ...value, user_id: req.user._id })
        await record.save()
        return res.status(201).json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const getAddresses = async (req, res, next) => {
    try {
        const records = await Address.find({ user_id: req.user._id })
            .populate("user_id", "first_name last_name")
        return res.json({ success: true, innerData: records })
    } catch (error) {
        next(error)
    }
}

const getAddressById = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const record = await Address.findOne({ _id: id, user_id: req.user._id })
            .populate("user_id", "first_name last_name")
        if (!record) {
            return res.status(404).json({ success: false, message: "Manzil topilmadi" })
        }

        return res.json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const updateAddress = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const { error, value } = updateAddressValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        const record = await Address.findOneAndUpdate(
            { _id: id, user_id: req.user._id },
            value,
            { returnDocument: "after", runValidators: true }
        )
            .populate("user_id", "first_name last_name")
        if (!record) {
            return res.status(404).json({ success: false, message: "Manzil topilmadi" })
        }

        return res.json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const deleteAddress = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        if (!(await Address.findOne({ _id: id, user_id: req.user._id }).select("_id"))) {
            return res.status(404).json({ success: false, message: "Manzil topilmadi" })
        }

        if (await Order.findOne({ address_id: id }).select("_id")) {
            return res.status(409).json({ success: false, message: "Manzil boshqa yozuvga bog'langan" })
        }

        const record = await Address.findOneAndDelete({ _id: id, user_id: req.user._id })
        if (!record) {
            return res.status(404).json({ success: false, message: "Manzil topilmadi" })
        }

        return res.json({ success: true, message: "Manzil o'chirildi" })
    } catch (error) {
        next(error)
    }
}

module.exports = { createAddress, getAddresses, getAddressById, updateAddress, deleteAddress }
