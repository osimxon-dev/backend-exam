const { randomBytes } = require("node:crypto")
const mongoose = require("mongoose")
const jwt = require("jsonwebtoken")
const jws = require("jws")
const { User } = require("../model/userSchema")

const jwtSecret = randomBytes(32)

const authenticate = async (req, res, next) => {
    const { userId } = req.params
    if (userId !== undefined && !mongoose.Types.ObjectId.isValid(userId)) {
        return res.status(400).json({ success: false, message: "ID formati noto‘g‘ri" })
    }

    const token = req.get("authorization")?.match(/^Bearer (\S+)$/i)?.[1]
    if (!token || !jws.isValid(token) || !jws.verify(token, "HS256", jwtSecret)) {
        return res.status(401).json({ success: false, message: "Tizimga kiring" })
    }

    const { sub, exp } = jwt.decode(token) || {}
    if (!mongoose.Types.ObjectId.isValid(sub) || !Number.isInteger(exp) || exp <= Date.now() / 1000) {
        return res.status(401).json({ success: false, message: "Tizimga kiring" })
    }

    const user = await User.findOne({ _id: sub, is_active: true })
    if (!user) {
        return res.status(401).json({
            success: false,
            message: "Tizimga kiring",
        })
    }
    if (userId && userId.toLowerCase() !== user.id) {
        return res.status(403).json({ success: false, message: "Bu amalga ruxsat yo‘q" })
    }

    req.user = user
    next()
}

module.exports = { authenticate, jwtSecret }
