const express = require('express')
const { PrismaClient } = require('@prisma/client')

const app = express()
const prisma = new PrismaClient()

app.use(express.json())

app.get('/tasks', async (req, res) => {
  const tasks = await prisma.task.findMany()
  res.json(tasks)
})

app.post('/tasks', async (req, res) => {
  const { text } = req.body
  if (!text) return res.status(400).json({ error: 'Text is required' })

  const task = await prisma.task.create({ data: { text } })
  res.status(201).json(task)
})

app.patch('/tasks/:id', async (req, res) => {
  const { id } = req.params
  const task = await prisma.task.update({
    where: { id: Number(id) },
    data: { done: true }
  })
  res.json(task)
})

app.delete('/tasks/:id', async (req, res) => {
  const { id } = req.params
  await prisma.task.delete({ where: { id: Number(id) } })
  res.json({ message: 'Task deleted' })
})

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000')
})