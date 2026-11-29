import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import connectDB from './config/db.js'
import studentRoutes from './routes/studentRoutes.js'

const app = express()

connectDB()

app.use(cors())
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Student Management API is running' })
})

app.use('/api/students', studentRoutes)

app.use((req, res) => {
  res.status(404).json({ message: 'API route not found' })
})

app.use((error, req, res, next) => {
  console.error(error)

  if (error.code === 11000) {
    return res.status(409).json({ message: 'A record with this value already exists' })
  }

  if (error.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid record ID' })
  }

  res.status(error.status || 500).json({
    message: error.message || 'Internal server error',
  })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
