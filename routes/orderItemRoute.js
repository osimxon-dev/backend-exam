const { Router } = require("express")
const orderItems = Router()

const {
    createOrderItem,
    getOrderItems,
    searchOrderItem,
    getOrderItemById,
    updateOrderItem,
    deleteOrderItem,
} = require("../controllers/orderItem.controller")
const { authenticate } = require("../middleware/auth")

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
 *                 type: number
 *                 minimum: 0
 *                 maximum: 9999999999.99
 *                 example: 10000
 *     responses:
 *       '201':
 *         description: Qo‘shildi
 *       '400':
 *         description: ID yoki so‘rov ma’lumotlari noto‘g‘ri
 *       '401':
 *         description: Tizimga kirish kerak
 *       '500':
 *         description: Ichki server xatosi
 */

orderItems.post("/addOrderItem", authenticate, createOrderItem)

/**
 * @swagger
 * /orderItems/getOrderItems:
 *   get:
 *     summary: Buyurtma bandi ro‘yxatini olish
 *     tags: [OrderItems]
 *     responses:
 *       '200':
 *         description: Ro‘yxat qaytarildi
 *       '401':
 *         description: Tizimga kirish kerak
 *       '500':
 *         description: Ichki server xatosi
 */

orderItems.get("/getOrderItems", authenticate, getOrderItems)

/**
 * @swagger
 * /orderItems/searchOrderItem:
 *   get:
 *     summary: OrderItems qidiruvi
 *     tags: [OrderItems]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         description: Buyurtma bandi, buyurtma yoki mahsulotning to‘liq ID si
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

orderItems.get("/searchOrderItem", authenticate, searchOrderItem)

/**
 * @swagger
 * /orderItems/getOrderItemById/{id}:
 *   get:
 *     summary: Buyurtma bandi ID bo‘yicha olish
 *     tags: [OrderItems]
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

orderItems.get("/getOrderItemById/:id", authenticate, getOrderItemById)

/**
 * @swagger
 * /orderItems/updateOrderItem/{id}:
 *   put:
 *     summary: Buyurtma bandi yangilash
 *     tags: [OrderItems]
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
 *                 type: number
 *                 minimum: 0
 *                 maximum: 9999999999.99
 *                 example: 10000
 *     responses:
 *       '200':
 *         description: Yangilandi
 *       '400':
 *         description: ID yoki so‘rov ma’lumotlari noto‘g‘ri
 *       '401':
 *         description: Tizimga kirish kerak
 *       '404':
 *         description: Yozuv topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */

orderItems.put("/updateOrderItem/:id", authenticate, updateOrderItem)

/**
 * @swagger
 * /orderItems/deleteOrderItem/{id}:
 *   delete:
 *     summary: Buyurtma bandi o‘chirish
 *     tags: [OrderItems]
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

orderItems.delete("/deleteOrderItem/:id", authenticate, deleteOrderItem)

module.exports = { orderItems }
