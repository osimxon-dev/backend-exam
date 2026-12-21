const mongoose = require("mongoose")
const { Tag } = require("../model/tagSchema")
const { ProductTag } = require("../model/productTagSchema")
const { tagValidationSchema, updateTagValidationSchema } = require("../validation/tagValidation")

const createTag = async (req, res) => {
    try {
        const { error, value } = tagValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        const { name } = value
        const record = new Tag({
            name,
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

const getTags = async (req, res) => {
    try {
        const records = await Tag.find({})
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

const getTagById = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const record = await Tag.findById(id)
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Teg topilmadi",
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

const updateTag = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const { error, value } = updateTagValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        const record = await Tag.findByIdAndUpdate(
            id,
            value,
            { returnDocument: "after", runValidators: true }
        )
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Teg topilmadi",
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

const deleteTag = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        if (await ProductTag.findOne({ tag_id: id }).select("_id")) {
            return res.status(409).json({
                success: false,
                message: "Teg boshqa yozuvga bog'langan",
            })
        }

        const record = await Tag.findByIdAndDelete(id)
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Teg topilmadi",
            })
        }

        return res.json({

            success: true,

            message: "Teg o'chirildi",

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
    createTag,
    getTags,
    getTagById,
    updateTag,
    deleteTag,
}
