const { Router } = require("express")
const users = Router()

const {
    postRegister,
    postLogin,
    getUsers,
    searchUser,
    getUserById,
    updateUser,
    deleteUser,
} = require("../controllers/users.controller")
const { authenticate } = require("../middleware/auth")

/**
 * @swagger
 * tags:
 *   - name: Users
 *     description: Foydalanuvchilarni boshqarish
 */

/**
 * @swagger
 * /users/register:
 *   post:
 *     summary: Ro'yxatdan o'tish
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties: false
 *             required: [first_name, last_name, email, password]
 *             properties:
 *               first_name:
 *                 type: string
 *                 maxLength: 50
 *                 example: Ali
 *               last_name:
 *                 type: string
 *                 maxLength: 50
 *                 example: Aliyev
 *               email:
 *                 type: string
 *                 format: email
 *                 maxLength: 120
 *                 example: osimxon@example.com
 *               phone_number:
 *                 type: string
 *                 maxLength: 20
 *                 nullable: true
 *                 example: '+998901234567'
 *               birth_date:
 *                 type: string
 *                 format: date
 *                 nullable: true
 *                 example: '2000-02-29'
 *               password:
 *                 type: string
 *                 format: password
 *                 minLength: 8
 *                 writeOnly: true
 *                 example: demo-parol123
 *                 description: Parol 72 baytdan oshmasligi kerak.
 *               is_active:
 *                 type: boolean
 *                 default: true
 *     responses:
 *       '201':
 *         description: Foydalanuvchi yaratildi
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       '400':
 *         description: Validatsiya xatosi yoki email band
 *       '500':
 *         description: Ichki server xatosi
 */

users.post("/register", postRegister)

/**
 * @swagger
 * /users/postLogin:
 *   post:
 *     summary: Tizimga kirish
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties: false
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 maxLength: 120
 *                 example: ali@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 writeOnly: true
 *                 example: demo-parol123
 *     responses:
 *       '200':
 *         description: JWT qaytarildi. Himoyalangan so‘rovda token Authorization headeriga Bearer shaklida yuboriladi.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Token
 *                 token:
 *                   type: string
 *       '400':
 *         description: Validatsiya xatosi yoki noto‘g‘ri parol
 *       '401':
 *         description: Email topilmadi yoki akkaunt faol emas
 *       '500':
 *         description: Ichki server xatosi
 */

users.post("/postLogin", postLogin)

/**
 * @swagger
 * /users/getUsers:
 *   get:
 *     summary: Foydalanuvchilar ro'yxatini olish
 *     tags: [Users]
 *     responses:
 *       '200':
 *         description: Foydalanuvchilarning ismi va familiyasi
 *       '401':
 *         description: Token yaroqsiz yoki akkaunt faol emas
 *       '500':
 *         description: Ichki server xatosi
 */

users.get("/getUsers", authenticate, getUsers)

/**
 * @swagger
 * /users/searchUser:
 *   get:
 *     summary: Users qidiruvi
 *     tags: [Users]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         description: Ismi yoki familiyasi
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

users.get("/searchUser", authenticate, searchUser)

/**
 * @swagger
 * /users/getUserById/{userId}:
 *   get:
 *     summary: O'z profilini olish
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         description: MongoDB ObjectId
 *         schema:
 *           type: string
 *           pattern: '^[0-9a-fA-F]{24}$'
 *     responses:
 *       '200':
 *         description: Profil qaytarildi
 *       '400':
 *         description: Noto'g'ri ID
 *       '401':
 *         description: Token yaroqsiz yoki akkaunt faol emas
 *       '403':
 *         description: Bu profilga kirish taqiqlangan
 *       '500':
 *         description: Ichki server xatosi
 */

users.get("/getUserById/:userId", authenticate, getUserById)

/**
 * @swagger
 * /users/updateUserById/{userId}:
 *   put:
 *     summary: O'z profilini yangilash
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: userId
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
 *               first_name:
 *                 type: string
 *                 maxLength: 50
 *                 example: Ali
 *               last_name:
 *                 type: string
 *                 maxLength: 50
 *                 example: Aliyev
 *               email:
 *                 type: string
 *                 format: email
 *                 maxLength: 120
 *                 example: osimxon@example.com
 *               phone_number:
 *                 type: string
 *                 maxLength: 20
 *                 nullable: true
 *                 example: '+998901234567'
 *               birth_date:
 *                 type: string
 *                 format: date
 *                 nullable: true
 *                 example: '2000-02-29'
 *               password:
 *                 type: string
 *                 format: password
 *                 minLength: 8
 *                 writeOnly: true
 *                 example: demo-parol123
 *                 description: Parol 72 baytdan oshmasligi kerak.
 *               is_active:
 *                 type: boolean
 *                 default: true
 *     responses:
 *       '200':
 *         description: Profil yangilandi
 *       '400':
 *         description: Noto'g'ri ID
 *       '401':
 *         description: Token yaroqsiz yoki akkaunt faol emas
 *       '403':
 *         description: Bu profilga kirish taqiqlangan
 *       '404':
 *         description: Foydalanuvchi topilmadi
 *       '409':
 *         description: Email band
 *       '500':
 *         description: Ichki server xatosi
 */

users.put("/updateUserById/:userId", authenticate, updateUser)

/**
 * @swagger
 * /users/deleteUser/{userId}:
 *   delete:
 *     summary: O'z profilini o'chirish
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         description: MongoDB ObjectId
 *         schema:
 *           type: string
 *           pattern: '^[0-9a-fA-F]{24}$'
 *     responses:
 *       '200':
 *         description: Foydalanuvchi o'chirildi
 *       '400':
 *         description: Noto'g'ri ID
 *       '401':
 *         description: Token yaroqsiz yoki akkaunt faol emas
 *       '403':
 *         description: Bu profilga kirish taqiqlangan
 *       '409':
 *         description: Foydalanuvchiga bog‘langan yozuvlar bor
 *       '500':
 *         description: Ichki server xatosi
 */

users.delete("/deleteUser/:userId", authenticate, deleteUser)

module.exports = { users }
