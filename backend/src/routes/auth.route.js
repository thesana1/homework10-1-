const { Router } = require('express')
const { register, login, getMe } = require('../controllers/auth.controller')
const { validateRegisterBody, validateLoginBody } = require('../middleware/validate')
const { isAuth } = require('../middleware/isAuth')

const router = Router()

router.post('/register', validateRegisterBody, register)
router.post('/login', validateLoginBody, login)
router.get('/me', isAuth, getMe)

module.exports = router
