const { Router } = require("express")
const categories = Router()

const {
    createCategory,
    getCategories,
    searchCategory,
    getCategoryById,
    updateCategory,
    deleteCategory,
} = require("../controllers/category.controller")

/**
 * @swagger
 * tags:
 *   - name: Categories
 *     description: Mahsulot kategoriyalari
 */

/**
 * @swagger
 * /categories/addCategory:
 *   post:
 *     summary: Kategoriya qo'shish
 *     tags: [Categories]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [id, name, slug]
 *             properties:
 *               id:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 2147483647
 *                 example: 1
 *               parent_id:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 2147483647
 *                 nullable: true
 *                 example: null
 *               name:
 *                 type: string
 *                 maxLength: 80
 *                 example: Elektronika
 *               slug:
 *                 type: string
 *                 maxLength: 80
 *                 example: elektronika
 *     responses:
 *       '201':
 *         description: Kategoriya yaratildi
 *       '400':
 *         description: So'rov yoki asosiy kategoriya noto'g'ri
 *       '409':
 *         description: Kategoriya ID si yoki slug band
 *       '500':
 *         description: Ichki server xatosi
 */

categories.post("/addCategory", createCategory)

/**
 * @swagger
 * /categories/getCategories:
 *   get:
 *     summary: Kategoriyalar ro'yxatini olish
 *     tags: [Categories]
 *     responses:
 *       '200':
 *         description: Kategoriyalar va ularning asosiy kategoriyalari
 *       '500':
 *         description: Ichki server xatosi
 */

categories.get("/getCategories", getCategories)

/**
 * @swagger
 * /categories/searchCategory:
 *   get:
 *     summary: Categories qidiruvi
 *     tags: [Categories]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         description: Nomi yoki slug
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

categories.get("/searchCategory", searchCategory)

/**
 * @swagger
 * /categories/getCategoryById/{id}:
 *   get:
 *     summary: Kategoriyani ID bo'yicha olish
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Kategoriyaning raqamli ID si
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 2147483647
 *     responses:
 *       '200':
 *         description: Kategoriya va uning asosiy kategoriyasi
 *       '400':
 *         description: ID formati noto'g'ri
 *       '404':
 *         description: Kategoriya topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */

categories.get("/getCategoryById/:id", getCategoryById)

/**
 * @swagger
 * /categories/updateCategory/{id}:
 *   put:
 *     summary: Kategoriyani yangilash
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Kategoriyaning raqamli ID si
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 2147483647
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties: false
 *             minProperties: 1
 *             properties:
 *               parent_id:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 2147483647
 *                 nullable: true
 *                 example: null
 *               name:
 *                 type: string
 *                 maxLength: 80
 *                 example: Elektronika
 *               slug:
 *                 type: string
 *                 maxLength: 80
 *                 example: elektronika
 *     responses:
 *       '200':
 *         description: Kategoriya yangilandi
 *       '400':
 *         description: ID yoki so'rov ma'lumotlari noto'g'ri
 *       '404':
 *         description: Kategoriya topilmadi
 *       '409':
 *         description: Slug band
 *       '500':
 *         description: Ichki server xatosi
 */

categories.put("/updateCategory/:id", updateCategory)

/**
 * @swagger
 * /categories/deleteCategory/{id}:
 *   delete:
 *     summary: Kategoriyani o'chirish
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Kategoriyaning raqamli ID si
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 2147483647
 *     responses:
 *       '200':
 *         description: Kategoriya o'chirildi
 *       '400':
 *         description: ID formati noto'g'ri
 *       '404':
 *         description: Kategoriya topilmadi
 *       '409':
 *         description: Kategoriyaga bog'langan yozuvlar bor
 *       '500':
 *         description: Ichki server xatosi
 */

categories.delete("/deleteCategory/:id", deleteCategory)

module.exports = { categories }
