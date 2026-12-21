const { Address } = require("../model/addressSchema")
const { Order } = require("../model/orderSchema")
const { addressValidationSchema, updateAddressValidationSchema, addressIdValidationSchema } = require("../validation/addressValidation")

const createAddress = async (req, res) => {
    try {
        const { error, value } = addressValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        const { city, district, street, house_number, postal_code, is_default } = value
        const record = new Address({
            user_id: req.user._id,
            city,
            district,
            street,
            house_number,
            postal_code,
            is_default,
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

const getAddresses = async (req, res) => {
    try {
        const records = await Address.find({ user_id: req.user._id })
            .populate("user_id", "first_name last_name")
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

const getAddressById = async (req, res) => {
    try {
        const { id } = req.params
        if (addressIdValidationSchema.validate(id).error) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const record = await Address.findOne({ _id: id, user_id: req.user._id })
            .populate("user_id", "first_name last_name")
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Manzil topilmadi",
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

const updateAddress = async (req, res) => {
    try {
        const { id } = req.params
        if (addressIdValidationSchema.validate(id).error) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        const { error, value } = updateAddressValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        const record = await Address.findOneAndUpdate(
            { _id: id, user_id: req.user._id },
            value,
            { returnDocument: "after", runValidators: true }
        )
            .populate("user_id", "first_name last_name")
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Manzil topilmadi",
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

const deleteAddress = async (req, res) => {
    try {
        const { id } = req.params
        if (addressIdValidationSchema.validate(id).error) {
            return res.status(400).json({
                success: false,
                message: "ID formati noto'g'ri",
            })
        }

        if (!(await Address.findOne({ _id: id, user_id: req.user._id }).select("_id"))) {
            return res.status(404).json({
                success: false,
                message: "Manzil topilmadi",
            })
        }

        if (await Order.findOne({ address_id: id }).select("_id")) {
            return res.status(409).json({
                success: false,
                message: "Manzil boshqa yozuvga bog'langan",
            })
        }

        const record = await Address.findOneAndDelete({ _id: id, user_id: req.user._id })
        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Manzil topilmadi",
            })
        }

        return res.json({
            success: true,
            message: "Manzil o'chirildi",

        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Ichki server xatosi",
        })
    }
}

const searchAddress = async (req, res) => {
    try {
        const { query } = req.query
        if (typeof query !== "string" || !query.trim() || query.trim().length > 120) {
            return res.status(400).json({
                success: false,
                message: "Qidiruv matni noto’g’ri",
            })
        }

        const pattern = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

        const records = await Address.find({
            user_id: req.user._id,
            $or: [
                { city: { $regex: pattern, $options: "i" } },
                { district: { $regex: pattern, $options: "i" } },
                { street: { $regex: pattern, $options: "i" } },
                { house_number: { $regex: pattern, $options: "i" } },
                { postal_code: { $regex: pattern, $options: "i" } },
            ],
        })
            .populate("user_id", "first_name last_name")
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
    createAddress,
    getAddresses,
    getAddressById,
    updateAddress,
    deleteAddress,
    searchAddress,
}
