const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { PrismaClient } = require('@prisma/client')
const { encrypt } = require('../utils/encrypt')
const prisma = new PrismaClient()
const router = express.Router()
const JWT_SECRET = process.env.JWT_SECRET || 'devjwt'

router.post('/register', async (req, res) => {
  try {
    const { email, password, name, age, sports, aadhaar } = req.body
    const pw = await bcrypt.hash(password, 10)
    const user = await prisma.user.create({ data: { email, password: pw, role: 'ATHLETE' } })
    const encId = encrypt(aadhaar || '')
    const athlete = await prisma.athlete.create({
      data: {
        name,
        age: Number(age || 0),
        sports: Array.isArray(sports) ? sports.join(',') : (sports || ''),
        aadhaarEncrypted: encId
      }
    })
    await prisma.user.update({ where: { id: user.id }, data: { athleteId: athlete.id } })
    const token = jwt.sign({ userId: user.id, role: 'ATHLETE' }, JWT_SECRET, { expiresIn: '7d' })
    res.json({ token })
  } catch (e) {
    console.error(e)
    res.status(500).json({ error: 'register failed', details: e.message })
  }
})

router.post('/login', async (req, res) => {
  const { email, password } = req.body
  const u = await prisma.user.findUnique({ where: { email } })
  if (!u) return res.status(401).json({ error: 'no user' })
  const ok = await bcrypt.compare(password, u.password)
  if (!ok) return res.status(401).json({ error: 'bad creds' })
  const token = jwt.sign({ userId: u.id, role: u.role }, JWT_SECRET, { expiresIn: '7d' })
  res.json({ token })
})

module.exports = router
