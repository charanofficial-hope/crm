import jwt from 'jsonwebtoken'
import { jwtExpiresIn, jwtSecret } from './env.js'

export function assertJwtConfiguration() {
  if (!jwtSecret) {
    const error = new Error('JWT_SECRET is not configured on the server')
    error.statusCode = 500
    throw error
  }
}

export default function generateToken(userId) {
  assertJwtConfiguration()

  return jwt.sign({}, jwtSecret, {
    subject: userId.toString(),
    expiresIn: jwtExpiresIn,
  })
}
