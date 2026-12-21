const { Router } = require("express")
const inventory = Router()

const {
    createInventory,
    getInventory,
    getInventoryById,
    updateInventory,
    deleteInventory,
} = require("../controllers/inventory.controller")
const { authenticate } = require("../middleware/auth")

/**
 * @swagger
 * tags:
 *   - name: Inventory
 *     description: Ombor qoldig‘i amallari
 */

/**
 * @swagger
 * /inventory/addInventory:
 *   post:
 *     summary: Ombor qoldig‘i qo‘shish
 *     tags: [Inventory]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties: false
 *             required: [product_id, warehouse_id, quantity]
 *             properties:
 *               product_id:
 *                 type: string
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 description: Mahsulot ID si
 *               warehouse_id:
 *                 type: string
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 description: Ombor ID si
 *               quantity:
 *                 type: integer
 *                 minimum: 0
 *                 maximum: 2147483647
 *     responses:
 *       '201':
 *         description: Qo‘shildi
 *       '400':
 *         description: ID yoki so‘rov ma’lumotlari noto‘g‘ri
 *       '401':
 *         description: Tizimga kirish kerak
 *       '409':
 *         description: Takroriy yoki bog‘langan yozuv
 *       '500':
 *         description: Ichki server xatosi
 */

inventory.post("/addInventory", authenticate, createInventory)

/**
 * @swagger
 * /inventory/getInventory:
 *   get:
 *     summary: Ombor qoldig‘i ro‘yxatini olish
 *     tags: [Inventory]
 *     responses:
 *       '200':
 *         description: Ro‘yxat qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */

inventory.get("/getInventory", getInventory)

/**
 * @swagger
 * /inventory/getInventoryById/{id}:
 *   get:
 *     summary: Ombor qoldig‘i ID bo‘yicha olish
 *     tags: [Inventory]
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

inventory.get("/getInventoryById/:id", getInventoryById)

/**
 * @swagger
 * /inventory/updateInventory/{id}:
 *   put:
 *     summary: Ombor qoldig‘i yangilash
 *     tags: [Inventory]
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
 *               warehouse_id:
 *                 type: string
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 description: Ombor ID si
 *               quantity:
 *                 type: integer
 *                 minimum: 0
 *                 maximum: 2147483647
 *     responses:
 *       '200':
 *         description: Yangilandi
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

inventory.put("/updateInventory/:id", authenticate, updateInventory)

/**
 * @swagger
 * /inventory/deleteInventory/{id}:
 *   delete:
 *     summary: Ombor qoldig‘i o‘chirish
 *     tags: [Inventory]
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

inventory.delete("/deleteInventory/:id", authenticate, deleteInventory)

module.exports = { inventory }
