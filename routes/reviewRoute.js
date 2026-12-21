const { Router } = require("express")
const reviews = Router()

const {
    createReview,
    getReviews,
    searchReview,
    getReviewById,
    updateReview,
    deleteReview,
} = require("../controllers/review.controller")
const { authenticate } = require("../middleware/auth")

/**
 * @swagger
 * tags:
 *   - name: Reviews
 *     description: Sharh amallari
 */

/**
 * @swagger
 * /reviews/addReview:
 *   post:
 *     summary: Sharh qo‘shish
 *     tags: [Reviews]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties: false
 *             required: [product_id, rating]
 *             properties:
 *               product_id:
 *                 type: string
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 description: Mahsulot ID si
 *               rating:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 5
 *                 example: 5
 *               comment:
 *                 type: string
 *                 nullable: true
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

reviews.post("/addReview", authenticate, createReview)

/**
 * @swagger
 * /reviews/getReviews:
 *   get:
 *     summary: Sharh ro‘yxatini olish
 *     tags: [Reviews]
 *     responses:
 *       '200':
 *         description: Ro‘yxat qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */

reviews.get("/getReviews", getReviews)

/**
 * @swagger
 * /reviews/searchReview:
 *   get:
 *     summary: Reviews qidiruvi
 *     tags: [Reviews]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         description: Izoh matni yoki 1 dan 5 gacha baho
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

reviews.get("/searchReview", searchReview)

/**
 * @swagger
 * /reviews/getReviewById/{id}:
 *   get:
 *     summary: Sharh ID bo‘yicha olish
 *     tags: [Reviews]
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

reviews.get("/getReviewById/:id", getReviewById)

/**
 * @swagger
 * /reviews/updateReview/{id}:
 *   put:
 *     summary: Sharh yangilash
 *     tags: [Reviews]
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
 *               rating:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 5
 *                 example: 5
 *               comment:
 *                 type: string
 *                 nullable: true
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

reviews.put("/updateReview/:id", authenticate, updateReview)

/**
 * @swagger
 * /reviews/deleteReview/{id}:
 *   delete:
 *     summary: Sharh o‘chirish
 *     tags: [Reviews]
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

reviews.delete("/deleteReview/:id", authenticate, deleteReview)

module.exports = { reviews }
