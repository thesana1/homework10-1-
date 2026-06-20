const { z } = require('zod')

const createProductSchema = z.object({
    name: z.string({ required_error: 'Product name is required' }).min(1, 'Name cannot be empty'),
    price: z.number({ required_error: 'Price is required', invalid_type_error: 'Price must be a number' }).positive('Price must be positive')
})

function validateProduct(data) { return createProductSchema.safeParse(data) }

module.exports = { validateProduct }
