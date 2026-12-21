const { Router } = require("express")
const addresses = Router()

const {
    createAddress,
    getAddresses,
    searchAddress,
    getAddressById,
    updateAddress,
    deleteAddress,
} = require("../controllers/address.controller")
const { authenticate } = require("../middleware/auth")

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
 *         description: Tizimga kirish kerak
 *       '500':
 *         description: Ichki server xatosi
 */

addresses.post("/addAddress", authenticate, createAddress)

/**
 * @swagger
 * /addresses/getAddresses:
 *   get:
 *     summary: Manzil ro‘yxatini olish
 *     tags: [Addresses]
 *     responses:
 *       '200':
 *         description: Ro‘yxat qaytarildi
 *       '401':
 *         description: Tizimga kirish kerak
 *       '500':
 *         description: Ichki server xatosi
 */

addresses.get("/getAddresses", authenticate, getAddresses)

/**
 * @swagger
 * /addresses/searchAddress:
 *   get:
 *     summary: Addresses qidiruvi
 *     tags: [Addresses]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         description: Shahar, tuman, ko‘cha, uy raqami yoki pochta indeksi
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

addresses.get("/searchAddress", authenticate, searchAddress)

/**
 * @swagger
 * /addresses/getAddressById/{id}:
 *   get:
 *     summary: Manzil ID bo‘yicha olish
 *     tags: [Addresses]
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

addresses.get("/getAddressById/:id", authenticate, getAddressById)

/**
 * @swagger
 * /addresses/updateAddress/{id}:
 *   put:
 *     summary: Manzil yangilash
 *     tags: [Addresses]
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
 *         description: Tizimga kirish kerak
 *       '404':
 *         description: Yozuv topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */

addresses.put("/updateAddress/:id", authenticate, updateAddress)

/**
 * @swagger
 * /addresses/deleteAddress/{id}:
 *   delete:
 *     summary: Manzil o‘chirish
 *     tags: [Addresses]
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

addresses.delete("/deleteAddress/:id", authenticate, deleteAddress)

module.exports = { addresses }
