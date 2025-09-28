import express from 'express'
import dotenv from 'dotenv'
import { connectDB } from './config/db.js'
import path from 'path'

dotenv.config()

const app = express()

//Middleware
app.use(express.json())

//Handle all the routes and their imports
import productRoute from './routes/product.route.js';

app.use('/api/products', productRoute)
const  __dirname = path.resolve()


if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, 'frontend/dist')))

    app.get(/.*/, (req, res) => {
        res.sendFile(path.resolve(__dirname, 'frontend', 'dist', 'index.html'))
    })
}

const PORT = process.env.PORT

app.listen(PORT, () => {
    console.log(`Server Running on port ${PORT}`)
    connectDB()
})