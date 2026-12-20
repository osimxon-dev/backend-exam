const { Router } = require("express")
const productTags = Router()

const { createProductTag, getProductTags, getProductTagById, updateProductTag, deleteProductTag } = require("../controllers/productTag.controller")
const { requireLogin } = require("../controllers/users.controller")

/**
 * @swagger
 * tags:
 *   - name: ProductTags
 *     description: Mahsulot tegi amallari
 */

/**
 * @swagger
 * /productTags/addProductTag:
 *   post:
 *     summary: Mahsulot tegi qo‘shish
 *     tags: [ProductTags]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties: false
 *             required: [product_id, tag_id]
 *             properties:
 *               product_id:
 *                 type: string
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 description: Mahsulot ID si
 *               tag_id:
 *                 type: string
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 description: Teg ID si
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

productTags.post("/addProductTag", requireLogin, createProductTag)

/**
 * @swagger
 * /productTags/getProductTags:
 *   get:
 *     summary: Mahsulot tegi ro‘yxatini olish
 *     tags: [ProductTags]
 *     responses:
 *       '200':
 *         description: Ro‘yxat qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */

productTags.get("/getProductTags", getProductTags)

/**
 * @swagger
 * /productTags/getProductTagById/{id}:
 *   get:
 *     summary: Mahsulot tegi ID bo‘yicha olish
 *     tags: [ProductTags]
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

productTags.get("/getProductTagById/:id", getProductTagById)

/**
 * @swagger
 * /productTags/updateProductTag/{id}:
 *   put:
 *     summary: Mahsulot tegi yangilash
 *     tags: [ProductTags]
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
 *               tag_id:
 *                 type: string
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 description: Teg ID si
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

productTags.put("/updateProductTag/:id", requireLogin, updateProductTag)

/**
 * @swagger
 * /productTags/deleteProductTag/{id}:
 *   delete:
 *     summary: Mahsulot tegi o‘chirish
 *     tags: [ProductTags]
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

productTags.delete("/deleteProductTag/:id", requireLogin, deleteProductTag)

module.exports = { productTags }
