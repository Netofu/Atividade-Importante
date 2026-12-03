const router = require('express').Router();
const prisma = require('../lib/prisma');
const auth = require('../middleware/auth');
const { expenseSchema } = require('../validators/schemas');

router.use(auth); // todas as rotas exigem autenticação

// LISTAR com filtros: ?category=&from=&to=
router.get('/', async (req, res) => {
  const { category, from, to } = req.query;
  const where = { userId: req.userId };

  if (category) where.category = category;
  if (from || to) {
    where.date = {};
    if (from) where.date.gte = new Date(from);
    if (to) where.date.lte = new Date(to);
  }

  const expenses = await prisma.expense.findMany({
    where,
    orderBy: { date: 'desc' },
  });

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  res.json({ expenses, total, count: expenses.length });
});

// BUSCAR UMA
router.get('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const expense = await prisma.expense.findFirst({
    where: { id, userId: req.userId },
  });
  if (!expense) return res.status(404).json({ error: 'Despesa não encontrada' });
  res.json(expense);
});

// CRIAR
router.post('/', async (req, res) => {
  const parsed = expenseSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }
  const { description, amount, category, date } = parsed.data;

  const expense = await prisma.expense.create({
    data: {
      description,
      amount,
      category,
      date: new Date(date),
      userId: req.userId,
    },
  });
  res.status(201).json(expense);
});

// ATUALIZAR
router.put('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const parsed = expenseSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  const existing = await prisma.expense.findFirst({
    where: { id, userId: req.userId },
  });
  if (!existing) return res.status(404).json({ error: 'Despesa não encontrada' });

  const updated = await prisma.expense.update({
    where: { id },
    data: { ...parsed.data, date: new Date(parsed.data.date) },
  });
  res.json(updated);
});

// EXCLUIR
router.delete('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const existing = await prisma.expense.findFirst({
    where: { id, userId: req.userId },
  });
  if (!existing) return res.status(404).json({ error: 'Despesa não encontrada' });

  await prisma.expense.delete({ where: { id } });
  res.status(204).send();
});

module.exports = router;
