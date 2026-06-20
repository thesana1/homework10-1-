const { z } = require('zod')

const createPostSchema = z.object({
    title: z.string({ required_error: 'Title is required' }).min(1, 'Title cannot be empty'),
    content: z.string({ required_error: 'Content is required' }).min(1, 'Content cannot be empty')
})

function validatePost(data) { return createPostSchema.safeParse(data) }

module.exports = { validatePost }
