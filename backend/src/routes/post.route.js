const { Router } = require('express')
const { getAllPosts, getPostById, createPost, updatePost, deletePost } = require('../controllers/post.controller')
const { validatePostBody, validateObjectId } = require('../middleware/validate')
const { isAuth } = require('../middleware/isAuth')

const router = Router()

router.get('/', getAllPosts)
router.get('/:id', validateObjectId('id'), getPostById)
router.post('/', isAuth, validatePostBody, createPost)
router.put('/:id', isAuth, validateObjectId('id'), validatePostBody, updatePost)
router.delete('/:id', isAuth, validateObjectId('id'), deletePost)

module.exports = router
