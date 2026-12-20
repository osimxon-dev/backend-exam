const mongoose = require("mongoose")
const { Review } = require("../model/reviewSchema")
const { Product } = require("../model/productSchema")
const { reviewValidationSchema, updateReviewValidationSchema } = require("../validation/reviewValidation")

const createReview = async (req, res, next) => {
    try {
        const { error, value } = reviewValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.product_id && !(await Product.findById(value.product_id).select("_id"))) {
            return res.status(400).json({ success: false, message: "Mahsulot topilmadi" })
        }

        const record = new Review({ ...value, user_id: req.user._id })
        await record.save()
        return res.status(201).json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const getReviews = async (req, res, next) => {
    try {
        const records = await Review.find({})
            .populate("product_id")
            .populate("user_id", "first_name last_name")
        return res.json({ success: true, innerData: records })
    } catch (error) {
        next(error)
    }
}

const getReviewById = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const record = await Review.findById(id)
            .populate("product_id")
            .populate("user_id", "first_name last_name")
        if (!record) {
            return res.status(404).json({ success: false, message: "Sharh topilmadi" })
        }

        return res.json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const updateReview = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const { error, value } = updateReviewValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.product_id && !(await Product.findById(value.product_id).select("_id"))) {
            return res.status(400).json({ success: false, message: "Mahsulot topilmadi" })
        }

        const record = await Review.findOneAndUpdate(
            { _id: id, user_id: req.user._id },
            value,
            { returnDocument: "after", runValidators: true }
        )
            .populate("product_id")
            .populate("user_id", "first_name last_name")
        if (!record) {
            return res.status(404).json({ success: false, message: "Sharh topilmadi" })
        }

        return res.json({ success: true, data: record })
    } catch (error) {
        next(error)
    }
}

const deleteReview = async (req, res, next) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const record = await Review.findOneAndDelete({ _id: id, user_id: req.user._id })
        if (!record) {
            return res.status(404).json({ success: false, message: "Sharh topilmadi" })
        }

        return res.json({ success: true, message: "Sharh o'chirildi" })
    } catch (error) {
        next(error)
    }
}

module.exports = { createReview, getReviews, getReviewById, updateReview, deleteReview }
