const mongoose = require("mongoose")
const { Brand } = require("../model/brandSchema")
const { Product } = require("../model/productSchema")
const { brandValidationSchema, updateBrandValidationSchema } = require("../validation/brandValidation")

const createBrand = async (req, res) => {
    try {
        const { error, value } = brandValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        const { name, country, website } = value
        const brand = new Brand({
            name,
            country,
            website,
        })
        await brand.save()
        return res.status(201).json({
            success: true,
            data: brand,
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

const getBrands = async (req, res) => {
    try {
        const brands = await Brand.find({})
        return res.json({
            success: true,
            innerData: brands,
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Ichki server xatosi",
        })
    }
}

const getBrandById = async (req, res) => {
    try {
        const { id } = req.params

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const brand = await Brand.findById(id)
        if (!brand) {
            return res.status(404).json({
                success: false,
                message: "Brend topilmadi",
            })
        }

        return res.json({

            success: true,

            data: brand,

        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Ichki server xatosi",
        })
    }
}

const updateBrand = async (req, res) => {
    try {
        const { id } = req.params

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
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
            return res.status(404).json({
                success: false,
                message: "Brend topilmadi",
            })
        }

        return res.json({

            success: true,

            data: brand,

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

const deleteBrand = async (req, res) => {
    try {
        const { id } = req.params

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        if (await Product.findOne({ brand_id: id }).select("_id")) {
            return res.status(409).json({
                success: false,
                message: "Brend mahsulotga bog'langan",
            })
        }

        const brand = await Brand.findByIdAndDelete(id)
        if (!brand) {
            return res.status(404).json({
                success: false,
                message: "Brend topilmadi",
            })
        }

        return res.json({

            success: true,

            message: "Brend o'chirildi",

        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Ichki server xatosi",
        })
    }
}

const searchBrand = async (req, res) => {
    try {
        const { query } = req.query
        if (typeof query !== "string" || !query.trim() || query.trim().length > 120) {
            return res.status(400).json({
                success: false,
                message: "Qidiruv matni noto’g’ri",
            })
        }

        const pattern = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

        const brands = await Brand.find({
            $or: [
                { name: { $regex: pattern, $options: "i" } },
                { country: { $regex: pattern, $options: "i" } },
                { website: { $regex: pattern, $options: "i" } },
            ],
        })
        return res.json({
            success: true,
            innerData: brands,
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
    createBrand,
    getBrands,
    getBrandById,
    updateBrand,
    deleteBrand,
    searchBrand,
}
