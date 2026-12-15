import cors from 'cors'
import express from 'express'
import { corsOrigins } from './Config/env.js'
import userRoutes from './Routes/route.js'
import contactRoutes from './Routes/contacts.js'
import errorHandler from './Middleware/errorHandler.js'

const app = express()

app.use(cors({ origin: corsOrigins }))
app.use(express.json({ limit: '1mb' }))

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/users', userRoutes)
app.use('/api/contacts', contactRoutes)

app.use(errorHandler)

export default app
