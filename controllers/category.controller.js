const { Category } = require("../model/categorySchema")
const { Product } = require("../model/productSchema")
const { categoryValidationSchema, updateCategoryValidationSchema } = require("../validation/categoryValidation")

const parseCategoryId = (rawId) => {
    const id = Number(rawId)
    if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
        return null
    }
    return id
}

const isValidParent = async (id, parentId) => {
    const visited = new Set([id])
    let current = parentId

    while (current !== null && current !== undefined) {
        if (visited.has(current)) {
            return false
        }
        visited.add(current)
        const parent = await Category.findById(current).select("parent_id")
        if (!parent) {
            return false
        }
        current = parent.parent_id
    }

    return true
}

const createCategory = async (req, res) => {
    try {
        const { error, value } = categoryValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        const { id, parent_id, name, slug } = value
        if (parent_id && (parent_id === id || !(await Category.findById(parent_id).select("_id")))) {
            return res.status(400).json({
                success: false,
                message: "Asosiy kategoriya noto'g'ri",
            })
        }

        const category = new Category({ _id: id, parent_id, name, slug })
        await category.save()
        return res.status(201).json({
            success: true,
            data: category,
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

const getCategories = async (req, res) => {
    try {
        const categories = await Category.find({}).populate("parent_id")
        return res.json({
            success: true,
            innerData: categories,
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Ichki server xatosi",
        })
    }
}

const getCategoryById = async (req, res) => {
    try {
        const id = parseCategoryId(req.params.id)
        if (id === null) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const category = await Category.findById(id).populate("parent_id")
        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Kategoriya topilmadi",
            })
        }

        return res.json({

            success: true,

            data: category,

        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Ichki server xatosi",
        })
    }
}

const updateCategory = async (req, res) => {
    try {
        const id = parseCategoryId(req.params.id)
        if (id === null) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const { error, value } = updateCategoryValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        if (value.parent_id !== undefined && value.parent_id !== null && !(await isValidParent(id, value.parent_id))) {
            return res.status(400).json({
                success: false,
                message: "Asosiy kategoriya noto'g'ri",
            })
        }

        const category = await Category.findByIdAndUpdate(
            id,
            value,
            { returnDocument: "after", runValidators: true }
        ).populate("parent_id")
        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Kategoriya topilmadi",
            })
        }

        return res.json({

            success: true,

            data: category,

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

const deleteCategory = async (req, res) => {
    try {
        const id = parseCategoryId(req.params.id)
        if (id === null) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        if (await Category.findOne({ parent_id: id }).select("_id") ||
            await Product.findOne({ category_id: id }).select("_id")) {
            return res.status(409).json({
                success: false,
                message: "Kategoriya boshqa yozuvga bog'langan",
            })
        }

        const category = await Category.findByIdAndDelete(id)
        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Kategoriya topilmadi",
            })
        }

        return res.json({

            success: true,

            message: "Kategoriya o'chirildi",

        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Ichki server xatosi",
        })
    }
}

const searchCategory = async (req, res) => {
    try {
        const { query } = req.query
        if (typeof query !== "string" || !query.trim() || query.trim().length > 120) {
            return res.status(400).json({
                success: false,
                message: "Qidiruv matni noto‘g‘ri",
            })
        }

        const pattern = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

        const categories = await Category.find({
            $or: [
                { name: { $regex: pattern, $options: "i" } },
                { slug: { $regex: pattern, $options: "i" } },
            ],
        }).populate("parent_id")
        return res.json({
            success: true,
            innerData: categories,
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
    createCategory,
    getCategories,
    getCategoryById,
    updateCategory,
    deleteCategory,
    searchCategory,
}
