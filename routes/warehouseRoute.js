const { Router } = require("express")
const warehouses = Router()

const { createWarehouse, getWarehouses, getWarehouseById, updateWarehouse, deleteWarehouse } = require("../controllers/warehouse.controller")
const { requireLogin } = require("../controllers/users.controller")

/**
 * @swagger
 * tags:
 *   - name: Warehouses
 *     description: Ombor amallari
 */

/**
 * @swagger
 * /warehouses/addWarehouse:
 *   post:
 *     summary: Ombor qo‘shish
 *     tags: [Warehouses]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties: false
 *             required: [name, city]
 *             properties:
 *               name:
 *                 type: string
 *                 maxLength: 80
 *               city:
 *                 type: string
 *                 maxLength: 60
 *               address:
 *                 type: string
 *                 maxLength: 150
 *                 nullable: true
 *               phone_number:
 *                 type: string
 *                 maxLength: 20
 *                 nullable: true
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

warehouses.post("/addWarehouse", requireLogin, createWarehouse)

/**
 * @swagger
 * /warehouses/getWarehouses:
 *   get:
 *     summary: Ombor ro‘yxatini olish
 *     tags: [Warehouses]
 *     responses:
 *       '200':
 *         description: Ro‘yxat qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */

warehouses.get("/getWarehouses", getWarehouses)

/**
 * @swagger
 * /warehouses/getWarehouseById/{id}:
 *   get:
 *     summary: Ombor ID bo‘yicha olish
 *     tags: [Warehouses]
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

warehouses.get("/getWarehouseById/:id", getWarehouseById)

/**
 * @swagger
 * /warehouses/updateWarehouse/{id}:
 *   put:
 *     summary: Ombor yangilash
 *     tags: [Warehouses]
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
 *                 maxLength: 80
 *               city:
 *                 type: string
 *                 maxLength: 60
 *               address:
 *                 type: string
 *                 maxLength: 150
 *                 nullable: true
 *               phone_number:
 *                 type: string
 *                 maxLength: 20
 *                 nullable: true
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

warehouses.put("/updateWarehouse/:id", requireLogin, updateWarehouse)

/**
 * @swagger
 * /warehouses/deleteWarehouse/{id}:
 *   delete:
 *     summary: Ombor o‘chirish
 *     tags: [Warehouses]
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

warehouses.delete("/deleteWarehouse/:id", requireLogin, deleteWarehouse)

module.exports = { warehouses }
