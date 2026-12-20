const mongoose = require("mongoose")
const { Coupon } = require("../model/couponSchema")
const { Order } = require("../model/orderSchema")
const { couponValidationSchema, updateCouponValidationSchema } = require("../validation/couponValidation")

const createCoupon = async (req, res, next) => {
    try {
        const { error, value } = couponValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.valid_from > value.valid_to) {
            return res.status(400).json({ success: false, message: "Kuponning tugash sanasi boshlanishidan oldin" })
        }
        const record = new Coupon(value)
        await record.save()
        return res.status(201).json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const getCoupons = async (req, res, next) => {
    try {
        const records = await Coupon.find({})
        return res.json({ success: true, innerData: records })
    } catch (error) {
        next(error)
    }
}

const getCouponById = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const record = await Coupon.findById(id)
        if (!record) {
            return res.status(404).json({ success: false, message: "Kupon topilmadi" })
        }

        return res.json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const updateCoupon = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const { error, value } = updateCouponValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.valid_from > value.valid_to) {
            return res.status(400).json({ success: false, message: "Kuponning tugash sanasi boshlanishidan oldin" })
        }

        const filter = { _id: id }
        if (value.valid_from && !value.valid_to) {
            filter.valid_to = { $gte: value.valid_from }
        }
        if (value.valid_to && !value.valid_from) {
            filter.valid_from = { $lte: value.valid_to }
        }

        const record = await Coupon.findOneAndUpdate(
            filter,
            value,
            { returnDocument: "after", runValidators: true }
        )
        if (!record) {
            if (await Coupon.findById(id).select("_id")) {
                return res.status(400).json({ success: false, message: "Kuponning tugash sanasi boshlanishidan oldin" })
            }
            return res.status(404).json({ success: false, message: "Kupon topilmadi" })
        }

        return res.json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const deleteCoupon = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        if (await Order.findOne({ coupon_id: id }).select("_id")) {
            return res.status(409).json({ success: false, message: "Kupon boshqa yozuvga bog'langan" })
        }

        const record = await Coupon.findByIdAndDelete(id)
        if (!record) {
            return res.status(404).json({ success: false, message: "Kupon topilmadi" })
        }

        return res.json({ success: true, message: "Kupon o'chirildi" })
    } catch (error) {
        next(error)
    }
}

module.exports = { createCoupon, getCoupons, getCouponById, updateCoupon, deleteCoupon }
