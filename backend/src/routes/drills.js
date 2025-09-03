const express = require('express')
const { PrismaClient } = require('@prisma/client')
const axios = require('axios')
const prisma = new PrismaClient()
const router = express.Router()

router.post('/', async (req, res) => {
  try {
    const { sport, drillType, value, units, athleteId } = req.body
    const mlUrl = process.env.ML_SERVICE_URL || 'http://localhost:8000'
    const r = await axios.post(`${mlUrl}/analyze`, { sport, drillType, value, units })
    const { normalized_score, recommendation } = r.data
    const aid = athleteId || 1
    const drill = await prisma.drill.create({
      data: { athleteId: aid, sport, drillType, value: Number(value || 0), units: units || '', normalizedScore: Number(normalized_score || 0), recommendation }
    })
    res.json({ normalized_score: drill.normalizedScore, recommendation: drill.recommendation })
  } catch (e) {
    console.error('drills error', e.message)
    res.status(500).json({ error: 'analysis failed', details: e.message })
  }
})

module.exports = router
