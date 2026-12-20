const { Router } = require("express")
const cartItems = Router()

const { createCartItem, getCartItems, getCartItemById, updateCartItem, deleteCartItem } = require("../controllers/cartItem.controller")
const { requireLogin } = require("../controllers/users.controller")

/**
 * @swagger
 * tags:
 *   - name: CartItems
 *     description: Savat yozuvi amallari
 */

/**
 * @swagger
 * /cartItems/addCartItem:
 *   post:
 *     summary: Savat yozuvi qo‘shish
 *     tags: [CartItems]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties: false
 *             required: [product_id]
 *             properties:
 *               product_id:
 *                 type: string
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 description: Mahsulot ID si
 *               quantity:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 2147483647
 *                 default: 1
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

cartItems.post("/addCartItem", requireLogin, createCartItem)

/**
 * @swagger
 * /cartItems/getCartItems:
 *   get:
 *     summary: Savat yozuvi ro‘yxatini olish
 *     tags: [CartItems]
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

cartItems.get("/getCartItems", requireLogin, getCartItems)

/**
 * @swagger
 * /cartItems/getCartItemById/{id}:
 *   get:
 *     summary: Savat yozuvi ID bo‘yicha olish
 *     tags: [CartItems]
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

cartItems.get("/getCartItemById/:id", requireLogin, getCartItemById)

/**
 * @swagger
 * /cartItems/updateCartItem/{id}:
 *   put:
 *     summary: Savat yozuvi yangilash
 *     tags: [CartItems]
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
 *               product_id:
 *                 type: string
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 description: Mahsulot ID si
 *               quantity:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 2147483647
 *                 default: 1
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

cartItems.put("/updateCartItem/:id", requireLogin, updateCartItem)

/**
 * @swagger
 * /cartItems/deleteCartItem/{id}:
 *   delete:
 *     summary: Savat yozuvi o‘chirish
 *     tags: [CartItems]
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

cartItems.delete("/deleteCartItem/:id", requireLogin, deleteCartItem)

module.exports = { cartItems }
