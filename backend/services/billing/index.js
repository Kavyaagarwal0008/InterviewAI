import express from "express"
import dotenv from "dotenv"
import { connectDB } from "./configs/db.js"
import billingRouter from "./routes/billing.route.js"
dotenv.config()

const app = express()
app.use(express.json())

const PORT = process.env.PORT || 6005

app.use("/", billingRouter)

app.use("/", (req, res) => {
    res.send("Hello From Billing Services")
})

app.listen(PORT, () => {
    console.log(`Billing Services started on ${PORT}`);
    connectDB()

})