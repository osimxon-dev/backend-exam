const { Category } = require("../model/categorySchema")
const { categoryValidationSchema } = require("../validation/categoryValidation")

const createCategory = async (req, res, next) => {
    try {
        const { error, value } = categoryValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        const { id, parent_id, name, slug } = value
        if (parent_id && (parent_id === id || !(await Category.findById(parent_id).select("_id")))) {
            return res.status(400).json({ success: false, message: "Asosiy kategoriya noto'g'ri" })
        }

        const category = new Category({ _id: id, parent_id, name, slug })
        await category.save()
        return res.status(201).json({ success: true, data: category })
    } catch (error) {
        next(error)
    }
}

const getCategories = async (req, res, next) => {
    try {
        const categories = await Category.find({}).populate("parent_id")
        return res.json({ success: true, innerData: categories })
    } catch (error) {
        next(error)
    }
}

module.exports = { createCategory, getCategories }
