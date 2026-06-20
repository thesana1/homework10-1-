const express = require('express')
const cors = require('cors')
const authRoutes = require('./routes/auth.route')
const productRoutes = require('./routes/product.route')
const postRoutes = require('./routes/post.route')

const app = express()

app.use(cors({ origin: 'http://localhost:5174', credentials: true }))
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/posts', postRoutes)

app.use((err, req, res, next) => {
    console.error(err.stack)
    res.status(err.status || 500).json({ message: err.message || 'Internal server error' })
})

module.exports = app
