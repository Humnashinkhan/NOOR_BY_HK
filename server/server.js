import express from 'express'
import cors from 'cors'
import connectDB from './config/db.js'

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors({ origin: process.env.CLIENT_URL }))
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.status(200).json({ message: 'NOOR BY HK server is running' })
})

await connectDB()

app.listen(PORT, (error) => {
  if (error) {
    console.error('Server failed to start:', error.message)
    process.exit(1)
  }
  console.log(`Server running on http://localhost:${PORT}`)
})