import express from 'express'
import dotenv from 'dotenv'
import { connectDB } from './config/db.js'
import Product from './models/product.model.js'
import mongoose from 'mongoose'

dotenv.config()

const app = express()

//Middleware
app.use(express.json())

//Handle all the routes and their imports
import productRoute from './routes/product.route.js';

app.use('/api/products', productRoute)

const PORT = process.env.PORT

app.listen(PORT, () => {
    console.log(`Server Running on port ${PORT}`)
    connectDB()
})