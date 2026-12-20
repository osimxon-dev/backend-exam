const { isObjectIdOrHexString } = require("mongoose")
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
    // Eski mahsulotning kategoriya ID sini unga mos yozuv bo'lmasa ham qaytaramiz.
    transform: (category, id) => category ?? id,
}

const createProduct = async (req, res, next) => {
    try {
        const { error, value } = productValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.category_id !== undefined && !(await Category.exists({ _id: value.category_id }))) {
            return res.status(400).json({ success: false, message: "Kategoriya topilmadi" })
        }

        if (value.brand_id && !(await Brand.exists({ _id: value.brand_id }))) {
            return res.status(400).json({ success: false, message: "Brend topilmadi" })
        }

        const product = new Product(value)
        await product.save()
        return res.status(201).json({ success: true, data: product })
    } catch (error) {
        next(error)
    }
}

const getProducts = async (req, res, next) => {
    try {
        const products = await Product.find({})
            .populate("brand_id")
            .populate(categoryPopulate)
        return res.json({ success: true, innerData: products })
    } catch (error) {
        next(error)
    }
}

const getProductById = async (req, res, next) => {
    try {
        const { id } = req.params

        if (!isObjectIdOrHexString(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const product = await Product.findById(id)
            .populate("brand_id")
            .populate(categoryPopulate)
        if (!product) {
            return res.status(404).json({ success: false, message: "Mahsulot topilmadi" })
        }

        return res.json({ success: true, data: product })
    } catch (error) {
        next(error)
    }
}

const updateProduct = async (req, res, next) => {
    try {
        const { id } = req.params

        if (!isObjectIdOrHexString(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const { error, value } = updateProductValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.category_id !== undefined && !(await Category.exists({ _id: value.category_id }))) {
            return res.status(400).json({ success: false, message: "Kategoriya topilmadi" })
        }

        if (value.brand_id && !(await Brand.exists({ _id: value.brand_id }))) {
            return res.status(400).json({ success: false, message: "Brend topilmadi" })
        }

        const product = await Product.findByIdAndUpdate(
            id,
            value,
            { returnDocument: "after", runValidators: true }
        )
            .populate("brand_id")
            .populate(categoryPopulate)
        if (!product) {
            return res.status(404).json({ success: false, message: "Mahsulot topilmadi" })
        }

        return res.json({ success: true, data: product })
    } catch (error) {
        next(error)
    }
}

const deleteProduct = async (req, res, next) => {
    try {
        const { id } = req.params

        if (!isObjectIdOrHexString(id)) {
            return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
        }

        const filter = { product_id: id }
        if (await ProductTag.exists(filter) || await Inventory.exists(filter) || await CartItem.exists(filter) ||
            await OrderItem.exists(filter) || await Review.exists(filter)) {
            return res.status(409).json({ success: false, message: "Mahsulotga bog'langan yozuvlar bor" })
        }

        const product = await Product.findByIdAndDelete(id)
        if (!product) {
            return res.status(404).json({ success: false, message: "Mahsulot topilmadi" })
        }

        return res.json({ success: true, message: "Mahsulot o'chirildi" })
    } catch (error) {
        next(error)
    }
}

module.exports = { createProduct, getProducts, getProductById, updateProduct, deleteProduct }
