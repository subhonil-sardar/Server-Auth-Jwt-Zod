const { z } = require('zod');

const registerSchema = z.object({
  fullName: z.string().min(1),
  address: z.string().min(1),
  phone: z.string().min(10),
  username: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(5)
});

const loginSchema = z.object({
  username: z.string().optional(),
  email: z.string().optional(),
  password: z.string().min(5)
});

module.exports = { registerSchema, loginSchema };