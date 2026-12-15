// backend dotenv configuration file for environment variables
import 'dotenv/config'

const port = Number.parseInt(process.env.PORT || '5000', 10)

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be a valid TCP port between 1 and 65535')
}

export const mongoUri =
  process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/personal-contact-manager'
export const jwtSecret = process.env.JWT_SECRET
export const jwtExpiresIn = process.env.JWT_EXPIRES_IN || '7d'
export const corsOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)
export { port }
