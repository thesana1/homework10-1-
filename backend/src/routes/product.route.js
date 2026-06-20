const { Router } = require('express')
const { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct } = require('../controllers/product.controller')
const { validateProductBody, validateObjectId } = require('../middleware/validate')
const { isAuth } = require('../middleware/isAuth')

const router = Router()

router.get('/', getAllProducts)
router.get('/:id', validateObjectId('id'), getProductById)
router.post('/', isAuth, validateProductBody, createProduct)
router.put('/:id', isAuth, validateObjectId('id'), validateProductBody, updateProduct)
router.delete('/:id', isAuth, validateObjectId('id'), deleteProduct)

module.exports = router
