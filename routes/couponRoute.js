const { Router } = require("express")
const coupons = Router()

const { createCoupon, getCoupons, getCouponById, updateCoupon, deleteCoupon } = require("../controllers/coupon.controller")
const { requireLogin } = require("../controllers/users.controller")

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
 *     security:
 *       - bearerAuth: []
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
 *         description: JWT token kerak
 *       '409':
 *         description: Takroriy yoki bog‘langan yozuv
 *       '500':
 *         description: Ichki server xatosi
 */

coupons.post("/addCoupon", requireLogin, createCoupon)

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
 *     security:
 *       - bearerAuth: []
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
 *         description: JWT token kerak
 *       '404':
 *         description: Yozuv topilmadi
 *       '409':
 *         description: Takroriy yoki bog‘langan yozuv
 *       '500':
 *         description: Ichki server xatosi
 */

coupons.put("/updateCoupon/:id", requireLogin, updateCoupon)

/**
 * @swagger
 * /coupons/deleteCoupon/{id}:
 *   delete:
 *     summary: Kupon o‘chirish
 *     tags: [Coupons]
 *     security:
 *       - bearerAuth: []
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
 *         description: JWT token kerak
 *       '404':
 *         description: Yozuv topilmadi
 *       '409':
 *         description: Takroriy yoki bog‘langan yozuv
 *       '500':
 *         description: Ichki server xatosi
 */

coupons.delete("/deleteCoupon/:id", requireLogin, deleteCoupon)

module.exports = { coupons }
