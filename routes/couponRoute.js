const { Router } = require("express")
const coupons = Router()

const {
    createCoupon,
    getCoupons,
    searchCoupon,
    getCouponById,
    updateCoupon,
    deleteCoupon,
} = require("../controllers/coupon.controller")
const { authenticate } = require("../middleware/auth")

/**
 * @swagger
 * tags:
 *   - name: Coupons
 *     description: Kupon amallari
 */

/**
 * @swagger
 * /coupons/addCoupon:
 *   post:
 *     summary: Kupon qo‘shish
 *     tags: [Coupons]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties: false
 *             required: [code, discount_percent, valid_from, valid_to]
 *             properties:
 *               code:
 *                 type: string
 *                 maxLength: 30
 *               discount_percent:
 *                 type: integer
 *                 minimum: 0
 *                 maximum: 100
 *               valid_from:
 *                 type: string
 *                 format: date
 *               valid_to:
 *                 type: string
 *                 format: date
 *               usage_limit:
 *                 type: integer
 *                 minimum: 0
 *                 maximum: 2147483647
 *                 nullable: true
 *               is_active:
 *                 type: boolean
 *                 default: true
 *     responses:
 *       '201':
 *         description: Qo‘shildi
 *       '400':
 *         description: ID yoki so‘rov ma’lumotlari noto‘g‘ri
 *       '401':
 *         description: Tizimga kirish kerak
 *       '409':
 *         description: Takroriy yoki bog‘langan yozuv
 *       '500':
 *         description: Ichki server xatosi
 */

coupons.post("/addCoupon", authenticate, createCoupon)

/**
 * @swagger
 * /coupons/getCoupons:
 *   get:
 *     summary: Kupon ro‘yxatini olish
 *     tags: [Coupons]
 *     responses:
 *       '200':
 *         description: Ro‘yxat qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */

coupons.get("/getCoupons", getCoupons)

/**
 * @swagger
 * /coupons/searchCoupon:
 *   get:
 *     summary: Coupons qidiruvi
 *     tags: [Coupons]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         description: Kupon kodi
 *         schema:
 *           type: string
 *           minLength: 1
 *           maxLength: 120
 *     responses:
 *       '200':
 *         description: Qidiruv natijalari
 *       '400':
 *         description: Qidiruv matni noto‘g‘ri
 *       '500':
 *         description: Ichki server xatosi
 */

coupons.get("/searchCoupon", searchCoupon)

/**
 * @swagger
 * /coupons/getCouponById/{id}:
 *   get:
 *     summary: Kupon ID bo‘yicha olish
 *     tags: [Coupons]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: MongoDB ObjectId
 *         schema:
 *           type: string
 *           pattern: '^[0-9a-fA-F]{24}$'
 *     responses:
 *       '200':
 *         description: Yozuv qaytarildi
 *       '400':
 *         description: ID yoki so‘rov ma’lumotlari noto‘g‘ri
 *       '404':
 *         description: Yozuv topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */

coupons.get("/getCouponById/:id", getCouponById)

/**
 * @swagger
 * /coupons/updateCoupon/{id}:
 *   put:
 *     summary: Kupon yangilash
 *     tags: [Coupons]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: MongoDB ObjectId
 *         schema:
 *           type: string
 *           pattern: '^[0-9a-fA-F]{24}$'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties: false
 *             minProperties: 1
 *             properties:
 *               code:
 *                 type: string
 *                 maxLength: 30
 *               discount_percent:
 *                 type: integer
 *                 minimum: 0
 *                 maximum: 100
 *               valid_from:
 *                 type: string
 *                 format: date
 *               valid_to:
 *                 type: string
 *                 format: date
 *               usage_limit:
 *                 type: integer
 *                 minimum: 0
 *                 maximum: 2147483647
 *                 nullable: true
 *               is_active:
 *                 type: boolean
 *                 default: true
 *     responses:
 *       '200':
 *         description: Yangilandi
 *       '400':
 *         description: ID yoki so‘rov ma’lumotlari noto‘g‘ri
 *       '401':
 *         description: Tizimga kirish kerak
 *       '404':
 *         description: Yozuv topilmadi
 *       '409':
 *         description: Takroriy yoki bog‘langan yozuv
 *       '500':
 *         description: Ichki server xatosi
 */

coupons.put("/updateCoupon/:id", authenticate, updateCoupon)

/**
 * @swagger
 * /coupons/deleteCoupon/{id}:
 *   delete:
 *     summary: Kupon o‘chirish
 *     tags: [Coupons]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: MongoDB ObjectId
 *         schema:
 *           type: string
 *           pattern: '^[0-9a-fA-F]{24}$'
 *     responses:
 *       '200':
 *         description: O‘chirildi
 *       '400':
 *         description: ID yoki so‘rov ma’lumotlari noto‘g‘ri
 *       '401':
 *         description: Tizimga kirish kerak
 *       '404':
 *         description: Yozuv topilmadi
 *       '409':
 *         description: Takroriy yoki bog‘langan yozuv
 *       '500':
 *         description: Ichki server xatosi
 */

coupons.delete("/deleteCoupon/:id", authenticate, deleteCoupon)

module.exports = { coupons }
