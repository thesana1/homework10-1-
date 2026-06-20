const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')

async function register(req, res, next) {
    try {
        const { username, email, password } = req.body
        const existing = await User.findOne({ email })
        if (existing) {
            return res.status(409).json({ message: 'Email already registered' })
        }
        const hashed = await bcrypt.hash(password, 12)
        await User.create({ username, email, password: hashed })
        res.status(201).json({ message: 'Registration successful' })
    } catch (err) { next(err) }
}

async function login(req, res, next) {
    try {
        const { email, password } = req.body
        const user = await User.findOne({ email })
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ message: 'Invalid email or password' })
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' })
        res.status(200).json({ message: 'Login successful', token })
    } catch (err) { next(err) }
}

async function getMe(req, res, next) {
    try {
        const user = await User.findById(req.user._id).select('-password')
        res.status(200).json(user)
    } catch (err) { next(err) }
}

module.exports = { register, login, getMe }
