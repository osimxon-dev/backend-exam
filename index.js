const express = require("express")
const cors = require("cors")
const { connect } = require("mongoose")
const swaggerJsdoc = require("swagger-jsdoc")
const swaggerUi = require("swagger-ui-express")
require("dotenv").config({ quiet: true })

const app = express()
app.use(express.json())
app.use(cors({
    origin: ["http://localhost:3000", "https://localhost:3001"],
}))

const { users } = require("./routes/userRoute")
app.use("/users", users)

const { products } = require("./routes/productRoute")
app.use("/products", products)

const { brands } = require("./routes/brandRoute")
app.use("/brands", brands)

const { categories } = require("./routes/categoryRoute")
app.use("/categories", categories)

const { addresses } = require("./routes/addressRoute")
app.use("/addresses", addresses)

const { tags } = require("./routes/tagRoute")
app.use("/tags", tags)

const { productTags } = require("./routes/productTagRoute")
app.use("/productTags", productTags)

const { warehouses } = require("./routes/warehouseRoute")
app.use("/warehouses", warehouses)

const { inventory } = require("./routes/inventoryRoute")
app.use("/inventory", inventory)

const { cartItems } = require("./routes/cartItemRoute")
app.use("/cartItems", cartItems)

const { coupons } = require("./routes/couponRoute")
app.use("/coupons", coupons)

const { orders } = require("./routes/orderRoute")
app.use("/orders", orders)

const { orderItems } = require("./routes/orderItemRoute")
app.use("/orderItems", orderItems)

const { payments } = require("./routes/paymentRoute")
app.use("/payments", payments)

const { reviews } = require("./routes/reviewRoute")
app.use("/reviews", reviews)

const swaggerOptions = {
    swaggerDefinition: {
        openapi: "3.0.0",
        info: {
            title: "Express API with Swagger",
            version: "1.0.0",
            description: "API documentation using Swagger",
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

    console.log(error)
    return res.status(500).json({ success: false, message: "Ichki server xatosi" })
})

async function connectToDB() {
    if (!process.env.MONGO_URL) {
        throw new Error(".env faylida MONGO_URL belgilang")
    }

    await connect(process.env.MONGO_URL, { serverSelectionTimeoutMS: 5000 })

    console.log("MongoDB connected successfully")
}

const PORT = process.env.PORT || 3000

if (require.main === module) {
    connectToDB().then(() => {
        app.listen(PORT, "localhost", () => {
            console.log("Server is running at http://localhost:" + PORT)
            console.log("Swagger docs at http://localhost:" + PORT + "/api-docs")
        })
    }).catch((error) => {
        console.log(error)
        process.exit(1)
    })
}

module.exports = { app }
