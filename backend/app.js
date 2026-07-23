import cookieParser from 'cookie-parser'
import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import dbConnection from './config/db.js'
import authRouter from './routes/authRoutes.js'
import carRouter from './routes/carRoutes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  }),
)
app.use(express.json())
app.use(cookieParser())

app.use('/auth', authRouter)
app.use('/cars', carRouter)

await dbConnection()

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
