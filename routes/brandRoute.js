const { Router } = require("express")
const brands = Router()

const {
    createBrand,
    getBrands,
    searchBrand,
    getBrandById,
    updateBrand,
    deleteBrand,
} = require("../controllers/brand.controller")

/**
 * @swagger
 * tags:
 *   - name: Brands
 *     description: Brendlarni boshqarish
 */

/**
 * @swagger
 * /brands/addBrand:
 *   post:
 *     summary: Brend qo'shish
 *     tags: [Brands]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties: false
 *             required: [name]
 *             properties:
 *               name:
 *                 type: string
 *                 maxLength: 80
 *                 example: Example Brand
 *               country:
 *                 type: string
 *                 maxLength: 60
 *                 nullable: true
 *                 example: O'zbekiston
 *               website:
 *                 type: string
 *                 format: uri
 *                 maxLength: 120
 *                 nullable: true
 *                 example: https://example.com
 *     responses:
 *       '201':
 *         description: Brend yaratildi
 *       '400':
 *         description: Validatsiya xatosi
 *       '409':
 *         description: Brend nomi band
 *       '500':
 *         description: Ichki server xatosi
 */

brands.post("/addBrand", createBrand)

/**
 * @swagger
 * /brands/getBrands:
 *   get:
 *     summary: Brendlar ro'yxatini olish
 *     tags: [Brands]
 *     responses:
 *       '200':
 *         description: Brendlar ro'yxati
 *       '500':
 *         description: Ichki server xatosi
 */

brands.get("/getBrands", getBrands)

/**
 * @swagger
 * /brands/searchBrand:
 *   get:
 *     summary: Brands qidiruvi
 *     tags: [Brands]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         description: Nomi, mamlakati yoki veb-sayti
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

brands.get("/searchBrand", searchBrand)

/**
 * @swagger
 * /brands/getBrandById/{id}:
 *   get:
 *     summary: Brendni ID bo'yicha olish
 *     tags: [Brands]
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
 *         description: Brend qaytarildi
 *       '400':
 *         description: Noto'g'ri ID
 *       '404':
 *         description: Brend topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */

brands.get("/getBrandById/:id", getBrandById)

/**
 * @swagger
 * /brands/updateBrand/{id}:
 *   put:
 *     summary: Brendni yangilash
 *     tags: [Brands]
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
 *               name:
 *                 type: string
 *                 maxLength: 80
 *                 example: Example Brand
 *               country:
 *                 type: string
 *                 maxLength: 60
 *                 nullable: true
 *                 example: O'zbekiston
 *               website:
 *                 type: string
 *                 format: uri
 *                 maxLength: 120
 *                 nullable: true
 *                 example: https://example.com
 *     responses:
 *       '200':
 *         description: Brend yangilandi
 *       '400':
 *         description: ID yoki so'rov ma'lumotlari noto'g'ri
 *       '404':
 *         description: Brend topilmadi
 *       '409':
 *         description: Brend nomi band
 *       '500':
 *         description: Ichki server xatosi
 */

brands.put("/updateBrand/:id", updateBrand)

/**
 * @swagger
 * /brands/deleteBrand/{id}:
 *   delete:
 *     summary: Brendni o'chirish
 *     tags: [Brands]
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
 *         description: Brend o'chirildi
 *       '400':
 *         description: Noto'g'ri ID
 *       '404':
 *         description: Brend topilmadi
 *       '409':
 *         description: Brend mahsulotga bog'langan
 *       '500':
 *         description: Ichki server xatosi
 */

brands.delete("/deleteBrand/:id", deleteBrand)

module.exports = { brands }
