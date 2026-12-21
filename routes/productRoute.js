const { Router } = require("express")
const products = Router()

const {
    createProduct,
    getProducts,
    searchProduct,
    getProductById,
    updateProduct,
    deleteProduct,
} = require("../controllers/product.controller")

/**
 * @swagger
 * tags:
 *   - name: Products
 *     description: Mahsulotlarni boshqarish
 */

/**
 * @swagger
 * /products/addProduct:
 *   post:
 *     summary: Mahsulot qo'shish
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties: false
 *             required: [category_id, name, price, discount_percent]
 *             properties:
 *               category_id:
 *                 type: integer
 *                 description: Mavjud kategoriyaning raqamli ID si
 *                 minimum: 1
 *                 maximum: 2147483647
 *                 example: 1
 *               brand_id:
 *                 type: string
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 nullable: true
 *                 example: null
 *               name:
 *                 type: string
 *                 maxLength: 150
 *                 example: Simsiz quloqchin
 *               description:
 *                 type: string
 *                 nullable: true
 *                 example: Bluetooth quloqchin
 *               price:
 *                 description: Narx ikki kasr xonasigacha qabul qilinadi.
 *                 type: number
 *                 minimum: 0
 *                 maximum: 9999999999.99
 *                 example: 149900
 *               discount_percent:
 *                 type: integer
 *                 minimum: 0
 *                 maximum: 100
 *                 example: 0
 *               is_active:
 *                 type: boolean
 *                 default: true
 *     responses:
 *       '201':
 *         description: Mahsulot yaratildi
 *       '400':
 *         description: Validatsiya xatosi, kategoriya yoki brend topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */

products.post("/addProduct", createProduct)

/**
 * @swagger
 * /products/getProducts:
 *   get:
 *     summary: Mahsulotlar ro'yxatini olish
 *     tags: [Products]
 *     responses:
 *       '200':
 *         description: Mahsulotlar kategoriya va brend ma’lumotlari bilan
 *       '500':
 *         description: Ichki server xatosi
 */

products.get("/getProducts", getProducts)

/**
 * @swagger
 * /products/searchProduct:
 *   get:
 *     summary: Products qidiruvi
 *     tags: [Products]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         description: Nomi yoki tavsifi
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

products.get("/searchProduct", searchProduct)

/**
 * @swagger
 * /products/getProductById/{id}:
 *   get:
 *     summary: Mahsulotni ID bo'yicha olish
 *     tags: [Products]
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
 *         description: Mahsulot kategoriya va brend ma’lumotlari bilan qaytarildi
 *       '400':
 *         description: Noto'g'ri ID
 *       '404':
 *         description: Mahsulot topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */

products.get("/getProductById/:id", getProductById)

/**
 * @swagger
 * /products/updateProduct/{id}:
 *   put:
 *     summary: Mahsulotni yangilash
 *     tags: [Products]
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
 *               category_id:
 *                 type: integer
 *                 description: Mavjud kategoriyaning raqamli ID si
 *                 minimum: 1
 *                 maximum: 2147483647
 *                 example: 1
 *               brand_id:
 *                 type: string
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 nullable: true
 *                 example: null
 *               name:
 *                 type: string
 *                 maxLength: 150
 *                 example: Simsiz quloqchin
 *               description:
 *                 type: string
 *                 nullable: true
 *                 example: Bluetooth quloqchin
 *               price:
 *                 description: Narx ikki kasr xonasigacha qabul qilinadi.
 *                 type: number
 *                 minimum: 0
 *                 maximum: 9999999999.99
 *                 example: 149900
 *               discount_percent:
 *                 type: integer
 *                 minimum: 0
 *                 maximum: 100
 *                 example: 0
 *               is_active:
 *                 type: boolean
 *                 default: true
 *     responses:
 *       '200':
 *         description: Yangilangan mahsulot kategoriya va brend ma’lumotlari bilan qaytarildi
 *       '400':
 *         description: ID yoki so'rov ma'lumotlari noto'g'ri
 *       '404':
 *         description: Mahsulot topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */

products.put("/updateProduct/:id", updateProduct)

/**
 * @swagger
 * /products/deleteProduct/{id}:
 *   delete:
 *     summary: Mahsulotni o'chirish
 *     tags: [Products]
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
 *         description: Mahsulot o'chirildi
 *       '400':
 *         description: Noto'g'ri ID
 *       '404':
 *         description: Mahsulot topilmadi
 *       '409':
 *         description: Mahsulotga bog‘langan yozuvlar bor
 *       '500':
 *         description: Ichki server xatosi
 */

products.delete("/deleteProduct/:id", deleteProduct)

module.exports = { products }
