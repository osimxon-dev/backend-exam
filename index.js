const express = require("express")
const cors = require("cors")
const { connect } = require("mongoose")
const swaggerJsdoc = require("swagger-jsdoc")
const swaggerUi = require("swagger-ui-express")
const { users } = require("./routes/userRoute")
const { products } = require("./routes/productRoute")
const { brands } = require("./routes/brandRoute")
const { categories } = require("./routes/categoryRoute")
const { addresses } = require("./routes/addressRoute")
const { tags } = require("./routes/tagRoute")
const { productTags } = require("./routes/productTagRoute")
const { warehouses } = require("./routes/warehouseRoute")
const { inventory } = require("./routes/inventoryRoute")
const { cartItems } = require("./routes/cartItemRoute")
const { coupons } = require("./routes/couponRoute")
const { orders } = require("./routes/orderRoute")
const { orderItems } = require("./routes/orderItemRoute")
const { payments } = require("./routes/paymentRoute")
const { reviews } = require("./routes/reviewRoute")
const { User } = require("./model/userSchema")
const { Brand } = require("./model/brandSchema")
const { Category } = require("./model/categorySchema")
const { Tag } = require("./model/tagSchema")
const { ProductTag } = require("./model/productTagSchema")
const { Inventory } = require("./model/inventorySchema")
const { CartItem } = require("./model/cartItemSchema")
const { Coupon } = require("./model/couponSchema")
const { Payment } = require("./model/paymentSchema")
require("dotenv").config({ quiet: true })

const app = express()
app.use(express.json())
app.use(cors({
    origin: ["http://localhost:3000", "https://localhost:3001"],
}))

app.use("/users", users)
app.use("/products", products)
app.use("/brands", brands)
app.use("/categories", categories)
app.use("/addresses", addresses)
app.use("/tags", tags)
app.use("/productTags", productTags)
app.use("/warehouses", warehouses)
app.use("/inventory", inventory)
app.use("/cartItems", cartItems)
app.use("/coupons", coupons)
app.use("/orders", orders)
app.use("/orderItems", orderItems)
app.use("/payments", payments)
app.use("/reviews", reviews)

const swaggerOptions = {
    swaggerDefinition: {
        openapi: "3.0.0",
        info: {
            title: "Store API",
            version: "1.0.0",
            description: "Onlayn do‘kon ma’lumotlarini boshqarish uchun API",
        },
        components: {
            securitySchemes: {
                bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
            },
        },
    },
    apis: [__dirname + "/routes/*.js"],
}

const swaggerDocs = swaggerJsdoc(swaggerOptions)
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs))

app.use((error, req, res, next) => {
    if (error.code === 11000) {
        return res.status(409).json({ success: false, message: "Bu qiymat allaqachon mavjud" })
    }
    if (error.name === "ValidationError" || error.type === "entity.parse.failed") {
        return res.status(400).json({ success: false, message: "So'rov ma'lumotlari noto'g'ri" })
    }
    if (error.type === "entity.too.large") {
        return res.status(413).json({ success: false, message: "So'rov hajmi juda katta" })
    }

    console.error("Server xatosi:", error.name)
    return res.status(500).json({ success: false, message: "Ichki server xatosi" })
})

async function startServer() {
    if (!process.env.MONGO_URL) {
        throw new Error(".env faylida MONGO_URL belgilang")
    }

    await connect(process.env.MONGO_URL, { serverSelectionTimeoutMS: 5000 })
    await Promise.all([
        User.init(),
        Brand.init(),
        Category.init(),
        Tag.init(),
        ProductTag.init(),
        Inventory.init(),
        CartItem.init(),
        Coupon.init(),
        Payment.init(),
    ])

    const port = process.env.PORT || 3000
    app.listen(port, "localhost", () => {
        console.log(`Server http://localhost:${port}`)
        console.log(`Swagger http://localhost:${port}/api-docs`)
    })
}

if (require.main === module) {
    startServer().catch((error) => {
        console.error("Server ishga tushmadi:", error.message)
        process.exit(1)
    })
}

module.exports = { app }
