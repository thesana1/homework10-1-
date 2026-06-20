const Product = require('../models/Product')
const User = require('../models/User')

async function getAllProducts(req, res, next) {
    try {
        const products = await Product.find().populate('user', 'username email')
        res.status(200).json(products)
    } catch (err) { next(err) }
}

async function getProductById(req, res, next) {
    try {
        const product = await Product.findById(req.params.id).populate('user', 'username email')
        if (!product) return res.status(404).json({ message: 'Product not found' })
        res.status(200).json(product)
    } catch (err) { next(err) }
}

async function createProduct(req, res, next) {
    try {
        const { name, price } = req.body
        const product = await Product.create({ name, price, user: req.user._id })
        await User.findByIdAndUpdate(req.user._id, { $push: { products: product._id } })
        const populated = await product.populate('user', 'username email')
        res.status(201).json(populated)
    } catch (err) { next(err) }
}

async function updateProduct(req, res, next) {
    try {
        const product = await Product.findById(req.params.id)
        if (!product) return res.status(404).json({ message: 'Product not found' })
        if (product.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not allowed to modify this product' })
        }
        const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).populate('user', 'username email')
        res.status(200).json(updated)
    } catch (err) { next(err) }
}

async function deleteProduct(req, res, next) {
    try {
        const product = await Product.findById(req.params.id)
        if (!product) return res.status(404).json({ message: 'Product not found' })
        if (product.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not allowed to modify this product' })
        }
        await Product.findByIdAndDelete(req.params.id)
        await User.findByIdAndUpdate(product.user, { $pull: { products: product._id } })
        res.status(204).send()
    } catch (err) { next(err) }
}

module.exports = { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct }
