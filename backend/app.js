import cookieParser from 'cookie-parser'
import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import dbConnection from './config/db.js'
import authRouter from './routes/authRoutes.js'
import carRouter from './routes/carRoutes.js'
import bookingRouter from './routes/bookingRoutes.js'
import aiRouter from './routes/aiRoutes.js'

const app = express()
dotenv.config()
const PORT = process.env.PORT || 3001

const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  process.env.FRONTEND_URL,
].filter(Boolean)

// Allow Google Identity Services postMessage when using popups.
// Reduces Cross-Origin-Opener-Policy related blocking for GSI flows.
// Safe: same-origin-allow-popups enables popups and postMessage.
app.use((req, res, next) => {
  try {
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups')
  } catch (e) {
    // ignore
  }
  next()
})

app.use(cookieParser())
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true)
      }
      callback(new Error('CORS origin not allowed'))
    },
    credentials: true,
  }),
)
app.use(express.json())

app.get('/health', (req, res) => res.status(200).json({ ok: true }))
app.use('/auth', authRouter)
app.use('/cars', carRouter)
app.use('/bookings', bookingRouter)
app.use('/ai', aiRouter)

await dbConnection()
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
