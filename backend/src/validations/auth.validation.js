const { z } = require('zod')

const registerSchema = z.object({
    username: z.string({ required_error: 'Username is required' }).min(2, 'Username must be at least 2 characters'),
    email: z.string({ required_error: 'Email is required' }).email('Invalid email format'),
    password: z.string({ required_error: 'Password is required' }).min(6, 'Password must be at least 6 characters')
})

const loginSchema = z.object({
    email: z.string({ required_error: 'Email is required' }).email('Invalid email format'),
    password: z.string({ required_error: 'Password is required' }).min(1, 'Password cannot be empty')
})

function validateRegister(data) { return registerSchema.safeParse(data) }
function validateLogin(data) { return loginSchema.safeParse(data) }

module.exports = { validateRegister, validateLogin }
