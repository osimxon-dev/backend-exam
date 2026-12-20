const { Router } = require("express")
const orderItems = Router()

const { createOrderItem, getOrderItems, getOrderItemById, updateOrderItem, deleteOrderItem } = require("../controllers/orderItem.controller")
const { requireLogin } = require("../controllers/users.controller")

/**
 * @swagger
 * tags:
 *   - name: OrderItems
 *     description: Buyurtma bandi amallari
 */

/**
 * @swagger
 * /orderItems/addOrderItem:
 *   post:
 *     summary: Buyurtma bandi qo‘shish
 *     tags: [OrderItems]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties: false
 *             required: [order_id, product_id, quantity, unit_price]
 *             properties:
 *               order_id:
 *                 type: string
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 description: Buyurtma ID si
 *               product_id:
 *                 type: string
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 description: Mahsulot ID si
 *               quantity:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 2147483647
 *               unit_price:
 *                 oneOf:
 *                   - type: string
 *                     pattern: '^[0-9]{1,10}([.][0-9]{1,2})?$'
 *                   - type: number
 *                     minimum: 0
 *                     maximum: 9999999999.99
 *                     multipleOf: 0.01
 *                 example: '10000.00'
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

orderItems.post("/addOrderItem", requireLogin, createOrderItem)

/**
 * @swagger
 * /orderItems/getOrderItems:
 *   get:
 *     summary: Buyurtma bandi ro‘yxatini olish
 *     tags: [OrderItems]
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

orderItems.get("/getOrderItems", requireLogin, getOrderItems)

/**
 * @swagger
 * /orderItems/getOrderItemById/{id}:
 *   get:
 *     summary: Buyurtma bandi ID bo‘yicha olish
 *     tags: [OrderItems]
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

orderItems.get("/getOrderItemById/:id", requireLogin, getOrderItemById)

/**
 * @swagger
 * /orderItems/updateOrderItem/{id}:
 *   put:
 *     summary: Buyurtma bandi yangilash
 *     tags: [OrderItems]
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
 *               order_id:
 *                 type: string
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 description: Buyurtma ID si
 *               product_id:
 *                 type: string
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 description: Mahsulot ID si
 *               quantity:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 2147483647
 *               unit_price:
 *                 oneOf:
 *                   - type: string
 *                     pattern: '^[0-9]{1,10}([.][0-9]{1,2})?$'
 *                   - type: number
 *                     minimum: 0
 *                     maximum: 9999999999.99
 *                     multipleOf: 0.01
 *                 example: '10000.00'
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

orderItems.put("/updateOrderItem/:id", requireLogin, updateOrderItem)

/**
 * @swagger
 * /orderItems/deleteOrderItem/{id}:
 *   delete:
 *     summary: Buyurtma bandi o‘chirish
 *     tags: [OrderItems]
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
 *       '500':
 *         description: Ichki server xatosi
 */

orderItems.delete("/deleteOrderItem/:id", requireLogin, deleteOrderItem)

module.exports = { orderItems }
