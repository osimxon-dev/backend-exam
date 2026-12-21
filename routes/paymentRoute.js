const { Router } = require("express")
const payments = Router()

const {
    createPayment,
    getPayments,
    searchPayment,
    getPaymentById,
    updatePayment,
    deletePayment,
} = require("../controllers/payment.controller")
const { authenticate } = require("../middleware/auth")

/**
 * @swagger
 * tags:
 *   - name: Payments
 *     description: To‘lov amallari
 */

/**
 * @swagger
 * /payments/addPayment:
 *   post:
 *     summary: To‘lov qo‘shish
 *     tags: [Payments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties: false
 *             required: [order_id, amount, method]
 *             properties:
 *               order_id:
 *                 type: string
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 description: Buyurtma ID si
 *               amount:
 *                 type: number
 *                 minimum: 0
 *                 maximum: 9999999999.99
 *                 example: 10000
 *               method:
 *                 type: string
 *                 maxLength: 20
 *               status:
 *                 type: string
 *                 maxLength: 20
 *                 default: "pending"
 *               transaction_code:
 *                 type: string
 *                 maxLength: 64
 *                 nullable: true
 *               paid_at:
 *                 type: string
 *                 format: date-time
 *                 nullable: true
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

payments.post("/addPayment", authenticate, createPayment)

/**
 * @swagger
 * /payments/getPayments:
 *   get:
 *     summary: To‘lov ro‘yxatini olish
 *     tags: [Payments]
 *     responses:
 *       '200':
 *         description: Ro‘yxat qaytarildi
 *       '401':
 *         description: Tizimga kirish kerak
 *       '500':
 *         description: Ichki server xatosi
 */

payments.get("/getPayments", authenticate, getPayments)

/**
 * @swagger
 * /payments/searchPayment:
 *   get:
 *     summary: Payments qidiruvi
 *     tags: [Payments]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         description: Usuli, holati, tranzaksiya kodi yoki to‘liq to‘lov va buyurtma ID si
 *         schema:
 *           type: string
 *           minLength: 1
 *           maxLength: 120
 *     responses:
 *       '200':
 *         description: Qidiruv natijalari
 *       '400':
 *         description: Qidiruv matni noto‘g‘ri
 *       '401':
 *         description: Tizimga kirish kerak
 *       '500':
 *         description: Ichki server xatosi
 */

payments.get("/searchPayment", authenticate, searchPayment)

/**
 * @swagger
 * /payments/getPaymentById/{id}:
 *   get:
 *     summary: To‘lov ID bo‘yicha olish
 *     tags: [Payments]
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
 *       '401':
 *         description: Tizimga kirish kerak
 *       '404':
 *         description: Yozuv topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */

payments.get("/getPaymentById/:id", authenticate, getPaymentById)

/**
 * @swagger
 * /payments/updatePayment/{id}:
 *   put:
 *     summary: To‘lov yangilash
 *     tags: [Payments]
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
 *               order_id:
 *                 type: string
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 description: Buyurtma ID si
 *               amount:
 *                 type: number
 *                 minimum: 0
 *                 maximum: 9999999999.99
 *                 example: 10000
 *               method:
 *                 type: string
 *                 maxLength: 20
 *               status:
 *                 type: string
 *                 maxLength: 20
 *                 default: "pending"
 *               transaction_code:
 *                 type: string
 *                 maxLength: 64
 *                 nullable: true
 *               paid_at:
 *                 type: string
 *                 format: date-time
 *                 nullable: true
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

payments.put("/updatePayment/:id", authenticate, updatePayment)

/**
 * @swagger
 * /payments/deletePayment/{id}:
 *   delete:
 *     summary: To‘lov o‘chirish
 *     tags: [Payments]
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
 *       '500':
 *         description: Ichki server xatosi
 */

payments.delete("/deletePayment/:id", authenticate, deletePayment)

module.exports = { payments }
