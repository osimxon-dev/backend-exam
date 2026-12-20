const { randomBytes } = require("node:crypto")
const mongoose = require("mongoose")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const { User } = require("../model/userSchema")
const { Address } = require("../model/addressSchema")
const { CartItem } = require("../model/cartItemSchema")
const { Order } = require("../model/orderSchema")
const { Review } = require("../model/reviewSchema")
const { registerValidationSchema, updateUserValidationSchema, loginValidationSchema } = require("../validation/userValidation")

const jwtSecret = randomBytes(32)

const postRegister = async (req, res, next) => {
    try {
        const { error, value } = registerValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        const { password, ...fields } = value
        const password_hash = await bcrypt.hash(password, 10)
        const user = new User({ ...fields, password_hash })
        await user.save()

        const data = user.toObject()
        delete data.password_hash
        return res.status(201).json({ success: true, message: "Ro'yxatdan o'tdingiz", data })
    } catch (error) {
        next(error)
    }
}

const postLogin = async (req, res, next) => {
    try {
        const { error, value } = loginValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        const { email, password } = value
        const user = await User.findOne({ email, is_active: true }).select("+password_hash")

        if (!user || !(await bcrypt.compare(password, user.password_hash))) {
            return res.status(401).json({ success: false, message: "Email yoki parol noto'g'ri" })
        }

        const token = jwt.sign({ sub: user.id }, jwtSecret, { expiresIn: "1h" })
        return res.json({ success: true, token })
    } catch (error) {
        next(error)
    }
}

const requireLogin = async (req, res, next) => {
    const token = req.get("authorization")?.match(/^Bearer (\S+)$/i)?.[1]
    let userId

    try {
        userId = jwt.verify(token, jwtSecret, { algorithms: ["HS256"] }).sub
    } catch {
        return res.status(401).json({ success: false, message: "Tizimga kiring" })
    }

    const user = await User.findOne({ _id: userId, is_active: true })
    if (!user) {
        return res.status(401).json({ success: false, message: "Tizimga kiring" })
    }
    req.user = user
    next()
}

const requireUser = (req, res, next) => {
    const { id } = req.params
    if (id !== undefined && !mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ success: false, message: "ID formati noto'g'ri" })
    }

    return requireLogin(req, res, () => {
        if (id && id.toLowerCase() !== req.user.id) {
            return res.status(403).json({ success: false, message: "Bu amalga ruxsat yo'q" })
        }
        next()
    })
}

const getUsers = async (req, res, next) => {
    try {
        const users = await User.find({ is_active: true }).select("first_name last_name")
        return res.json({ success: true, innerData: users })
    } catch (error) {
        next(error)
    }
}

const getUserById = async (req, res, next) => {
    try {
        return res.json({ success: true, data: req.user })
    } catch (error) {
        next(error)
    }
}

const updateUser = async (req, res, next) => {
    try {
        const { error, value } = updateUserValidationSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ success: false, message: error.details[0].message })
        }

        const { password, ...fields } = value
        if (password) {
            fields.password_hash = await bcrypt.hash(password, 10)
        }

        const user = await User.findByIdAndUpdate(
            req.user.id,
            fields,
            { returnDocument: "after", runValidators: true }
        )
        if (!user) {
            return res.status(404).json({ success: false, message: "Foydalanuvchi topilmadi" })
        }

        return res.json({ success: true, data: user })
    } catch (error) {
        next(error)
    }
}

const deleteUser = async (req, res, next) => {
    try {
        const filter = { user_id: req.user.id }
        if (await Address.findOne(filter).select("_id") || await CartItem.findOne(filter).select("_id") ||
            await Order.findOne(filter).select("_id") || await Review.findOne(filter).select("_id")) {
            return res.status(409).json({ success: false, message: "Foydalanuvchiga bog'langan yozuvlar bor" })
        }

        await User.findByIdAndDelete(req.user.id)
        return res.json({ success: true, message: "Foydalanuvchi o'chirildi" })
    } catch (error) {
        next(error)
    }
}

module.exports = {
    postRegister,
    postLogin,
    requireLogin,
    requireUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
}
