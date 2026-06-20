const mongoose = require('mongoose')
const { validateRegister, validateLogin } = require('../validations/auth.validation')
const { validateProduct } = require('../validations/product.validation')
const { validatePost } = require('../validations/post.validation')

function run(schema) {
    return (req, res, next) => {
        const result = schema(req.body)
        if (!result.success) {
            const messages = result.error.issues.map(i => i.message)
            return res.status(400).json({ message: messages.join(', ') })
        }
        req.body = result.data
        next()
    }
}

function validateObjectId(paramName) {
    return (req, res, next) => {
        if (!mongoose.Types.ObjectId.isValid(req.params[paramName])) {
            return res.status(400).json({ message: `Invalid ${paramName}` })
        }
        next()
    }
}

module.exports = {
    validateRegisterBody: run(validateRegister),
    validateLoginBody: run(validateLogin),
    validateProductBody: run(validateProduct),
    validatePostBody: run(validatePost),
    validateObjectId
}
