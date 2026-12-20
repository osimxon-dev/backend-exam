const mongoose = require("mongoose")
const { Brand } = require("../model/brandSchema")
const { Product } = require("../model/productSchema")
const { brandValidationSchema, updateBrandValidationSchema } = require("../validation/brandValidation")

const createBrand = async (req, res, next) => {
    try {
        const { error, value } = brandValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        const brand = new Brand(value)
        await brand.save()
        return res.status(201).json({ success: true, data: brand })
    } catch (error) {
        next(error)
    }
}

const getBrands = async (req, res, next) => {
    try {
        const brands = await Brand.find({})
        return res.json({ success: true, innerData: brands })
    } catch (error) {
        next(error)
    }
}

const getBrandById = async (req, res, next) => {
    try {
        const { id } = req.params

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const brand = await Brand.findById(id)
        if (!brand) {
            return res.status(404).json({ success: false, message: "Brend topilmadi" })
        }

        return res.json({ success: true, data: brand })
    } catch (error) {
        next(error)
    }
}

const updateBrand = async (req, res, next) => {
    try {
        const { id } = req.params

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const { error, value } = updateBrandValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        const brand = await Brand.findByIdAndUpdate(
            id,
            value,
            { returnDocument: "after", runValidators: true }
        )
        if (!brand) {
            return res.status(404).json({ success: false, message: "Brend topilmadi" })
        }

        return res.json({ success: true, data: brand })
    } catch (error) {
        next(error)
    }
}

const deleteBrand = async (req, res, next) => {
    try {
        const { id } = req.params

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        if (await Product.findOne({ brand_id: id }).select("_id")) {
            return res.status(409).json({ success: false, message: "Brend mahsulotga bog'langan" })
        }

        const brand = await Brand.findByIdAndDelete(id)
        if (!brand) {
            return res.status(404).json({ success: false, message: "Brend topilmadi" })
        }

        return res.json({ success: true, message: "Brend o'chirildi" })
    } catch (error) {
        next(error)
    }
}

module.exports = { createBrand, getBrands, getBrandById, updateBrand, deleteBrand }
