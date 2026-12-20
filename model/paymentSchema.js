const { Schema, model } = require("mongoose")
const { Order } = require("./orderSchema")

const paymentSchema = new Schema({
    order_id: { type: Schema.Types.ObjectId, ref: Order, required: true, unique: true },
    amount: { type: Schema.Types.Decimal128, required: true },
    method: { type: String, required: true, trim: true, maxlength: 20 },
    status: { type: String, required: true, trim: true, maxlength: 20, default: "pending" },
    transaction_code: { type: String, trim: true, maxlength: 64, default: null },
    paid_at: { type: Date, default: null },
}, {
    toJSON: {
        transform(doc, result) {
            result.amount = result.amount.toString()
        },
    },
})

const Payment = model("payment", paymentSchema)
module.exports = { Payment }
