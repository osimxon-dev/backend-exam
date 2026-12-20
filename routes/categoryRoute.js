const { Router } = require("express")
const categories = Router()

const { createCategory, getCategories } = require("../controllers/category.controller")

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

module.exports = { categories }
