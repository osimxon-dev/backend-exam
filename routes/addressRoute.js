const { Router } = require("express")
const addresses = Router()

const { createAddress, getAddresses, getAddressById, updateAddress, deleteAddress } = require("../controllers/address.controller")
const { requireLogin } = require("../controllers/users.controller")

/**
 * @swagger
 * tags:
 *   - name: Addresses
 *     description: Manzil amallari
 */

/**
 * @swagger
 * /addresses/addAddress:
 *   post:
 *     summary: Manzil qo‘shish
 *     tags: [Addresses]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties: false
 *             required: [city, street, is_default]
 *             properties:
 *               city:
 *                 type: string
 *                 maxLength: 60
 *               district:
 *                 type: string
 *                 maxLength: 60
 *                 nullable: true
 *               street:
 *                 type: string
 *                 maxLength: 120
 *               house_number:
 *                 type: string
 *                 maxLength: 10
 *                 nullable: true
 *               postal_code:
 *                 type: string
 *                 maxLength: 10
 *                 nullable: true
 *               is_default:
 *                 type: boolean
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

addresses.post("/addAddress", requireLogin, createAddress)

/**
 * @swagger
 * /addresses/getAddresses:
 *   get:
 *     summary: Manzil ro‘yxatini olish
 *     tags: [Addresses]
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

addresses.get("/getAddresses", requireLogin, getAddresses)

/**
 * @swagger
 * /addresses/getAddressById/{id}:
 *   get:
 *     summary: Manzil ID bo‘yicha olish
 *     tags: [Addresses]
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

addresses.get("/getAddressById/:id", requireLogin, getAddressById)

/**
 * @swagger
 * /addresses/updateAddress/{id}:
 *   put:
 *     summary: Manzil yangilash
 *     tags: [Addresses]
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
 *               city:
 *                 type: string
 *                 maxLength: 60
 *               district:
 *                 type: string
 *                 maxLength: 60
 *                 nullable: true
 *               street:
 *                 type: string
 *                 maxLength: 120
 *               house_number:
 *                 type: string
 *                 maxLength: 10
 *                 nullable: true
 *               postal_code:
 *                 type: string
 *                 maxLength: 10
 *                 nullable: true
 *               is_default:
 *                 type: boolean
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

addresses.put("/updateAddress/:id", requireLogin, updateAddress)

/**
 * @swagger
 * /addresses/deleteAddress/{id}:
 *   delete:
 *     summary: Manzil o‘chirish
 *     tags: [Addresses]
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

addresses.delete("/deleteAddress/:id", requireLogin, deleteAddress)

module.exports = { addresses }
