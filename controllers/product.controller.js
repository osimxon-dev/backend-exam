const mongoose = require("mongoose")
const { Brand } = require("../model/brandSchema")
const { Category } = require("../model/categorySchema")
const { Product } = require("../model/productSchema")
const { ProductTag } = require("../model/productTagSchema")
const { Inventory } = require("../model/inventorySchema")
const { CartItem } = require("../model/cartItemSchema")
const { OrderItem } = require("../model/orderItemSchema")
const { Review } = require("../model/reviewSchema")
const { productValidationSchema, updateProductValidationSchema } = require("../validation/productValidation")

const categoryPopulate = {
    path: "category_id",
    transform: (category, id) => category ?? id,
}

const createProduct = async (req, res) => {
    try {
        const { error, value } = productValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.category_id !== undefined && !(await Category.findById(value.category_id).select("_id"))) {
            return res.status(400).json({
                success: false,
                message: "Kategoriya topilmadi",
            })
        }

        if (value.brand_id && !(await Brand.findById(value.brand_id).select("_id"))) {
            return res.status(400).json({
                success: false,
                message: "Brend topilmadi",
            })
        }

        const { category_id, brand_id, name, description, price, discount_percent, is_active } = value
        const product = new Product({
            category_id,
            brand_id,
            name,
            description,
            price,
            discount_percent,
            is_active,
        })
        await product.save()
        return res.status(201).json({
            success: true,
            data: product,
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

const getProducts = async (req, res) => {
    try {
        const products = await Product.find({})
            .populate("brand_id")
            .populate(categoryPopulate)
        return res.json({
            success: true,
            innerData: products,
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Ichki server xatosi",
        })
    }
}

const getProductById = async (req, res) => {
    try {
        const { id } = req.params

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const product = await Product.findById(id)
            .populate("brand_id")
            .populate(categoryPopulate)
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Mahsulot topilmadi",
            })
        }

        return res.json({

            success: true,

            data: product,

        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Ichki server xatosi",
        })
    }
}

const updateProduct = async (req, res) => {
    try {
        const { id } = req.params

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const { error, value } = updateProductValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.category_id !== undefined && !(await Category.findById(value.category_id).select("_id"))) {
            return res.status(400).json({
                success: false,
                message: "Kategoriya topilmadi",
            })
        }

        if (value.brand_id && !(await Brand.findById(value.brand_id).select("_id"))) {
            return res.status(400).json({
                success: false,
                message: "Brend topilmadi",
            })
        }

        const product = await Product.findByIdAndUpdate(
            id,
            value,
            { returnDocument: "after", runValidators: true }
        )
            .populate("brand_id")
            .populate(categoryPopulate)
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Mahsulot topilmadi",
            })
        }

        return res.json({

            success: true,

            data: product,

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

const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const filter = { product_id: id }
        if (await ProductTag.findOne(filter).select("_id") || await Inventory.findOne(filter).select("_id") ||
            await CartItem.findOne(filter).select("_id") || await OrderItem.findOne(filter).select("_id") ||
            await Review.findOne(filter).select("_id")) {
            return res.status(409).json({
                success: false,
                message: "Mahsulotga bog'langan yozuvlar bor",
            })
        }

        const product = await Product.findByIdAndDelete(id)
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Mahsulot topilmadi",
            })
        }

        return res.json({

            success: true,

            message: "Mahsulot o'chirildi",

        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Ichki server xatosi",
        })
    }
}

const searchProduct = async (req, res) => {
    try {
        const { query } = req.query
        if (typeof query !== "string" || !query.trim() || query.trim().length > 120) {
            return res.status(400).json({
                success: false,
                message: "Qidiruv matni noto‘g‘ri",
            })
        }

        const pattern = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

        const products = await Product.find({
            $or: [
                { name: { $regex: pattern, $options: "i" } },
                { description: { $regex: pattern, $options: "i" } },
            ],
        })
            .populate("brand_id")
            .populate(categoryPopulate)
        return res.json({
            success: true,
            innerData: products,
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
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    searchProduct,
}
