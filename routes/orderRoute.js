const { Router } = require("express")
const orders = Router()

const { createOrder, getOrders, getOrderById, updateOrder, deleteOrder } = require("../controllers/order.controller")
const { requireLogin } = require("../controllers/users.controller")

/**
 * @swagger
 * tags:
 *   - name: Orders
 *     description: Buyurtma amallari
 */

/**
 * @swagger
 * /orders/addOrder:
 *   post:
 *     summary: Buyurtma qo‘shish
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties: false
 *             required: [address_id, total_amount]
 *             properties:
 *               address_id:
 *                 type: string
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 description: Manzil ID si
 *               coupon_id:
 *                 type: string
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 description: Kupon ID si
 *                 nullable: true
 *               status:
 *                 type: string
 *                 maxLength: 20
 *                 default: "new"
 *               total_amount:
 *                 oneOf:
 *                   - type: string
 *                     pattern: '^[0-9]{1,10}([.][0-9]{1,2})?$'
 *                   - type: number
 *                     minimum: 0
 *                     maximum: 9999999999.99
 *                     multipleOf: 0.01
 *                 example: '10000.00'
 *               delivered_at:
 *                 type: string
 *                 format: date-time
 *                 nullable: true
 *     responses:
 *       '201':
 *         description: Qo‘shildi
 *       '400':
 *         description: ID yoki so‘rov ma’lumotlari noto‘g‘ri
 *       '401':
 *         description: JWT token kerak
 *       '500':
 *         description: Ichki server xatosi
 */

orders.post("/addOrder", requireLogin, createOrder)

/**
 * @swagger
 * /orders/getOrders:
 *   get:
 *     summary: Buyurtma ro‘yxatini olish
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: Ro‘yxat qaytarildi
 *       '401':
 *         description: JWT token kerak
 *       '500':
 *         description: Ichki server xatosi
 */

orders.get("/getOrders", requireLogin, getOrders)

/**
 * @swagger
 * /orders/getOrderById/{id}:
 *   get:
 *     summary: Buyurtma ID bo‘yicha olish
 *     tags: [Orders]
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
 *         description: Yozuv qaytarildi
 *       '400':
 *         description: ID yoki so‘rov ma’lumotlari noto‘g‘ri
 *       '401':
 *         description: JWT token kerak
 *       '404':
 *         description: Yozuv topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */

orders.get("/getOrderById/:id", requireLogin, getOrderById)

/**
 * @swagger
 * /orders/updateOrder/{id}:
 *   put:
 *     summary: Buyurtma yangilash
 *     tags: [Orders]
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
 *               address_id:
 *                 type: string
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 description: Manzil ID si
 *               coupon_id:
 *                 type: string
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 description: Kupon ID si
 *                 nullable: true
 *               status:
 *                 type: string
 *                 maxLength: 20
 *                 default: "new"
 *               total_amount:
 *                 oneOf:
 *                   - type: string
 *                     pattern: '^[0-9]{1,10}([.][0-9]{1,2})?$'
 *                   - type: number
 *                     minimum: 0
 *                     maximum: 9999999999.99
 *                     multipleOf: 0.01
 *                 example: '10000.00'
 *               delivered_at:
 *                 type: string
 *                 format: date-time
 *                 nullable: true
 *     responses:
 *       '200':
 *         description: Yangilandi
 *       '400':
 *         description: ID yoki so‘rov ma’lumotlari noto‘g‘ri
 *       '401':
 *         description: JWT token kerak
 *       '404':
 *         description: Yozuv topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */

orders.put("/updateOrder/:id", requireLogin, updateOrder)

/**
 * @swagger
 * /orders/deleteOrder/{id}:
 *   delete:
 *     summary: Buyurtma o‘chirish
 *     tags: [Orders]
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

orders.delete("/deleteOrder/:id", requireLogin, deleteOrder)

module.exports = { orders }
