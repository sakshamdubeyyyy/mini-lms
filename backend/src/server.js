import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'

import prisma from './config/database.js'


const app = express()

app.use(helmet())

app.use(cors({
  origin: process.env.CLIENT_URL,
}))

app.use(express.json())

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'LMS API is running',
  })
})

app.get('/api/health', async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`

    res.status(200).json({
      success: true,
      message: 'LMS API and database are connected',
    })
  } catch (error) {
    console.error('Database health check failed:', error)

    res.status(500).json({
      success: false,
      message: 'Database connection failed',
    })
  }
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})