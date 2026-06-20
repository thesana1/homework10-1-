const Post = require('../models/Post')
const User = require('../models/User')

async function getAllPosts(req, res, next) {
    try {
        const page = Math.max(1, parseInt(req.query.page) || 1)
        const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10))
        const skip = (page - 1) * limit

        const [posts, totalItems] = await Promise.all([
            Post.find().skip(skip).limit(limit).populate('author', 'username email'),
            Post.countDocuments()
        ])

        res.status(200).json({
            totalItems,
            totalPages: Math.ceil(totalItems / limit),
            currentPage: page,
            data: posts
        })
    } catch (err) { next(err) }
}

async function getPostById(req, res, next) {
    try {
        const post = await Post.findById(req.params.id).populate('author', 'username email')
        if (!post) return res.status(404).json({ message: 'Post not found' })
        res.status(200).json(post)
    } catch (err) { next(err) }
}

async function createPost(req, res, next) {
    try {
        const { title, content } = req.body
        const post = await Post.create({ title, content, author: req.user._id })
        await User.findByIdAndUpdate(req.user._id, { $push: { posts: post._id } })
        const populated = await post.populate('author', 'username email')
        res.status(201).json(populated)
    } catch (err) { next(err) }
}

async function updatePost(req, res, next) {
    try {
        const post = await Post.findById(req.params.id)
        if (!post) return res.status(404).json({ message: 'Post not found' })
        if (post.author.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'You are not allowed to modify this post' })
        }
        const updated = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).populate('author', 'username email')
        res.status(200).json(updated)
    } catch (err) { next(err) }
}

async function deletePost(req, res, next) {
    try {
        const post = await Post.findById(req.params.id)
        if (!post) return res.status(404).json({ message: 'Post not found' })
        if (post.author.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'You are not allowed to modify this post' })
        }
        await Post.findByIdAndDelete(req.params.id)
        await User.findByIdAndUpdate(post.author, { $pull: { posts: post._id } })
        res.status(204).send()
    } catch (err) { next(err) }
}

module.exports = { getAllPosts, getPostById, createPost, updatePost, deletePost }
