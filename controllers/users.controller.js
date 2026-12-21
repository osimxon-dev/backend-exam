const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const { jwtSecret } = require("../middleware/auth")
const { User } = require("../model/userSchema")
const { Address } = require("../model/addressSchema")
const { CartItem } = require("../model/cartItemSchema")
const { Order } = require("../model/orderSchema")
const { Review } = require("../model/reviewSchema")
const { registerValidationSchema, updateUserValidationSchema, loginValidationSchema } = require("../validation/userValidation")

const postRegister = async (req, res) => {
    try {
        const { error, value } = registerValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        const {
            email,
            password,
            first_name,
            last_name,
            phone_number,
            birth_date,
            is_active,
        } = value

        const existingUser = await User.findOne({ email }).select("_id")
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Bu email bilan ro‘yxatdan o‘tgan foydalanuvchi mavjud.",
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = new User({
            email,
            first_name,
            last_name,
            phone_number,
            birth_date,
            is_active,
            password_hash: hashedPassword,
        })
        await newUser.save()
        return res.status(201).json({
            success: true,
            message: "Ro‘yxatga olish muvaffaqiyatli yakunlandi.",
        })
    } catch (error) {
        console.log("Xato", error)
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: "Bu email bilan ro‘yxatdan o‘tgan foydalanuvchi mavjud.",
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
            message: "Server xatosi: Ro‘yxatga olish jarayonida xatolik yuz berdi",
        })
    }
}

const postLogin = async (req, res) => {
    try {
        const { error, value } = loginValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message,
            })
        }

        const { email, password } = value

        const user = await User.findOne({ email, is_active: true }).select("+password_hash")
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Email is invalid",
            })
        }

        const passwordMatch = await bcrypt.compare(password, user.password_hash)
        if (!passwordMatch) {
            return res.status(400).json({
                success: false,
                message: "Email or password is invalid",
            })
        }

        const token = jwt.sign({ sub: user.id }, jwtSecret, { expiresIn: "1h" })
        return res.json({
            message: "Token",
            token: token,
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Server error: An error occurred during the login process",
        })
    }
}

const getUsers = async (req, res) => {
    try {
        const users = await User.find({ is_active: true }).select("first_name last_name")
        return res.json({
            success: true,
            innerData: users,
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Ichki server xatosi",
        })
    }
}

const getUserById = async (req, res) => {
    try {
        return res.json({
            success: true,
            data: req.user,
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Ichki server xatosi",
        })
    }
}

const updateUser = async (req, res) => {
    try {
        const { error, value } = updateUserValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        const { password, ...fields } = value
        if (fields.email && await User.findOne({ email: fields.email, _id: { $ne: req.user._id } }).select("_id")) {
            return res.status(409).json({ success: false, message: "Bu email allaqachon mavjud" })
        }
        if (password) {
            fields.password_hash = await bcrypt.hash(password, 10)
        }

        const user = await User.findByIdAndUpdate(
            req.user.id,
            fields,
            { returnDocument: "after", runValidators: true }
        )
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Foydalanuvchi topilmadi",
            })
        }

        return res.json({

            success: true,

            data: user,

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

const deleteUser = async (req, res) => {
    try {
        const filter = { user_id: req.user.id }
        if (await Address.findOne(filter).select("_id") || await CartItem.findOne(filter).select("_id") ||
            await Order.findOne(filter).select("_id") || await Review.findOne(filter).select("_id")) {
            return res.status(409).json({
                success: false,
                message: "Foydalanuvchiga bog'langan yozuvlar bor",
            })
        }

        await User.findByIdAndDelete(req.user.id)
        return res.json({
            success: true,
            message: "Foydalanuvchi o'chirildi",
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Ichki server xatosi",
        })
    }
}

const searchUser = async (req, res) => {
    try {
        const { query } = req.query
        if (typeof query !== "string" || !query.trim() || query.trim().length > 120) {
            return res.status(400).json({
                success: false,
                message: "Qidiruv matni noto‘g‘ri",
            })
        }

        const pattern = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

        const users = await User.find({
            is_active: true,
            $or: [
                { first_name: { $regex: pattern, $options: "i" } },
                { last_name: { $regex: pattern, $options: "i" } },
            ],
        }).select("first_name last_name")
        return res.json({
            success: true,
            innerData: users,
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
    postRegister,
    postLogin,
    getUsers,
    searchUser,
    getUserById,
    updateUser,
    deleteUser,
}
