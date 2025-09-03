require('dotenv').config()
const express = require('express')
const cors = require('cors')
const authRoutes = require('./routes/auth')
const drillRoutes = require('./routes/drills')
const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()
const app = express()
app.use(cors())
app.use(express.json())

app.get('/health', (req, res) => res.json({ status: 'ok' }))
app.use('/auth', authRoutes)
app.use('/drills', drillRoutes)

const port = process.env.BACKEND_PORT || 4000
app.listen(port, () => console.log('Backend listening on', port))

// quick seed
async function seed() {
  try {
    const count = await prisma.athlete.count()
    if (count === 0) {
      await prisma.athlete.create({ data: { name: 'Demo Athlete', age: 16, sports: 'football,athletics', aadhaarEncrypted: 'seed' } })
      console.log('Seeded demo athlete')
    }
  } catch (e) { console.error('seed fail', e.message) }
}
seed()
