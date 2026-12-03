const { z } = require('zod');

const registerSchema = z.object({
  name: z.string().min(2, 'Nome deve ter ao menos 2 caracteres'),
  email: z.string().email('E-mail inválido'),
  password: z.string().min(6, 'Senha deve ter ao menos 6 caracteres'),
});

const loginSchema = z.object({
  email: z.string().email('E-mail inválido'),
  password: z.string().min(1, 'Senha obrigatória'),
});

const expenseSchema = z.object({
  description: z.string().min(1, 'Descrição obrigatória').max(120),
  amount: z.number().positive('Valor deve ser positivo'),
  category: z.enum(['alimentacao', 'transporte', 'lazer', 'saude', 'outros']),
  date: z.string().datetime({ offset: true }).or(z.string().datetime()),
});

module.exports = { registerSchema, loginSchema, expenseSchema };
