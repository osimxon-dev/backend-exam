const mongoose = require("mongoose")
const { Coupon } = require("../model/couponSchema")
const { Order } = require("../model/orderSchema")
const { couponValidationSchema, updateCouponValidationSchema } = require("../validation/couponValidation")

const createCoupon = async (req, res) => {
    try {
        const { error, value } = couponValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        const dates = [value.valid_from, value.valid_to]
        if (dates.some(date => date && new Date(date).toJSON()?.slice(0, 10) !== date)) {
            return res.status(400).json({
                success: false,
                message: "Kupon sanasi noto‘g‘ri",
            })
        }

        if (value.valid_from > value.valid_to) {
            return res.status(400).json({
                success: false,
                message: "Kuponning tugash sanasi boshlanishidan oldin",
            })
        }
        const { code, discount_percent, valid_from, valid_to, usage_limit, is_active } = value
        const record = new Coupon({
            code,
            discount_percent,
            valid_from,
            valid_to,
            usage_limit,
            is_active,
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

const getCoupons = async (req, res) => {
    try {
        const records = await Coupon.find({})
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

const getCouponById = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const record = await Coupon.findById(id)
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Kupon topilmadi",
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

const updateCoupon = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const { error, value } = updateCouponValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        const dates = [value.valid_from, value.valid_to]
        if (dates.some(date => date && new Date(date).toJSON()?.slice(0, 10) !== date)) {
            return res.status(400).json({
                success: false,
                message: "Kupon sanasi noto‘g‘ri",
            })
        }

        if (value.valid_from > value.valid_to) {
            return res.status(400).json({
                success: false,
                message: "Kuponning tugash sanasi boshlanishidan oldin",
            })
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
                return res.status(400).json({
                    success: false,
                    message: "Kuponning tugash sanasi boshlanishidan oldin",
                })
            }
            return res.status(404).json({
                success: false,
                message: "Kupon topilmadi",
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

const deleteCoupon = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        if (await Order.findOne({ coupon_id: id }).select("_id")) {
            return res.status(409).json({
                success: false,
                message: "Kupon boshqa yozuvga bog'langan",
            })
        }

        const record = await Coupon.findByIdAndDelete(id)
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Kupon topilmadi",
            })
        }

        return res.json({

            success: true,

            message: "Kupon o'chirildi",

        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Ichki server xatosi",
        })
    }
}

const searchCoupon = async (req, res) => {
    try {
        const { query } = req.query
        if (typeof query !== "string" || !query.trim() || query.trim().length > 120) {
            return res.status(400).json({
                success: false,
                message: "Qidiruv matni noto‘g‘ri",
            })
        }

        const pattern = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

        const records = await Coupon.find({ code: { $regex: pattern, $options: "i" } })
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
    createCoupon,
    getCoupons,
    getCouponById,
    updateCoupon,
    deleteCoupon,
    searchCoupon,
}
