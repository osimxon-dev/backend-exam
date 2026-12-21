const mongoose = require("mongoose")
const { ProductTag } = require("../model/productTagSchema")
const { Tag } = require("../model/tagSchema")
const { Product } = require("../model/productSchema")
const { productTagValidationSchema, updateProductTagValidationSchema } = require("../validation/productTagValidation")

const createProductTag = async (req, res) => {
    try {
        const { error, value } = productTagValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.tag_id && !(await Tag.findById(value.tag_id).select("_id"))) {
            return res.status(400).json({
                success: false,
                message: "Teg topilmadi",
            })
        }

        if (value.product_id && !(await Product.findById(value.product_id).select("_id"))) {
            return res.status(400).json({
                success: false,
                message: "Mahsulot topilmadi",
            })
        }

        const { product_id, tag_id } = value
        const record = new ProductTag({
            product_id,
            tag_id,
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

const getProductTags = async (req, res) => {
    try {
        const records = await ProductTag.find({})
            .populate("tag_id")
            .populate("product_id")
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

const getProductTagById = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const record = await ProductTag.findById(id)
            .populate("tag_id")
            .populate("product_id")
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Mahsulot tegi topilmadi",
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

const updateProductTag = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const { error, value } = updateProductTagValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.tag_id && !(await Tag.findById(value.tag_id).select("_id"))) {
            return res.status(400).json({
                success: false,
                message: "Teg topilmadi",
            })
        }

        if (value.product_id && !(await Product.findById(value.product_id).select("_id"))) {
            return res.status(400).json({
                success: false,
                message: "Mahsulot topilmadi",
            })
        }

        const record = await ProductTag.findByIdAndUpdate(
            id,
            value,
            { returnDocument: "after", runValidators: true }
        )
            .populate("tag_id")
            .populate("product_id")
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Mahsulot tegi topilmadi",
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

const deleteProductTag = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const record = await ProductTag.findByIdAndDelete(id)
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Mahsulot tegi topilmadi",
            })
        }

        return res.json({

            success: true,

            message: "Mahsulot tegi o'chirildi",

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
    createProductTag,
    getProductTags,
    getProductTagById,
    updateProductTag,
    deleteProductTag,
}
