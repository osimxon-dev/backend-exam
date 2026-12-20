const { Router } = require("express")
const tags = Router()

const { createTag, getTags, getTagById, updateTag, deleteTag } = require("../controllers/tag.controller")
const { requireLogin } = require("../controllers/users.controller")

/**
 * @swagger
 * tags:
 *   - name: Tags
 *     description: Teg amallari
 */

/**
 * @swagger
 * /tags/addTag:
 *   post:
 *     summary: Teg qo‘shish
 *     tags: [Tags]
 *     security:
 *       - bearerAuth: []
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
 *                 maxLength: 50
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

tags.post("/addTag", requireLogin, createTag)

/**
 * @swagger
 * /tags/getTags:
 *   get:
 *     summary: Teg ro‘yxatini olish
 *     tags: [Tags]
 *     responses:
 *       '200':
 *         description: Ro‘yxat qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */

tags.get("/getTags", getTags)

/**
 * @swagger
 * /tags/getTagById/{id}:
 *   get:
 *     summary: Teg ID bo‘yicha olish
 *     tags: [Tags]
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

tags.get("/getTagById/:id", getTagById)

/**
 * @swagger
 * /tags/updateTag/{id}:
 *   put:
 *     summary: Teg yangilash
 *     tags: [Tags]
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
 *               name:
 *                 type: string
 *                 maxLength: 50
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

tags.put("/updateTag/:id", requireLogin, updateTag)

/**
 * @swagger
 * /tags/deleteTag/{id}:
 *   delete:
 *     summary: Teg o‘chirish
 *     tags: [Tags]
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

tags.delete("/deleteTag/:id", requireLogin, deleteTag)

module.exports = { tags }
