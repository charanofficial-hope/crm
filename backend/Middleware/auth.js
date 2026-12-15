import asyncHandler from 'express-async-handler'
import jwt from 'jsonwebtoken'
import { jwtSecret } from '../Config/env.js'
import User from '../Model/user.js'

function verifyToken(token) {
  return new Promise((resolve) => {
    jwt.verify(token, jwtSecret, (error, payload) => {
      resolve(error ? null : payload)
    })
  })
}

export default asyncHandler(async (req, res, next) => {
  const authorization = req.get('authorization')
  const credentials = authorization?.split(' ') ?? []
  const [scheme, token] = credentials

  if (credentials.length !== 2 || scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Authentication token is required' })
  }
  if (!jwtSecret) {
    return res.status(500).json({ message: 'JWT_SECRET is not configured on the server' })
  }

  const payload = await verifyToken(token)
  if (
    typeof payload !== 'object' ||
    payload === null ||
    typeof payload.sub !== 'string' ||
    !/^[a-f\d]{24}$/i.test(payload.sub)
  ) {
    return res.status(401).json({ message: 'Invalid or expired authentication token' })
  }

  const userExists = await User.exists({ _id: payload.sub })
  if (!userExists) {
    return res.status(401).json({ message: 'Authentication account no longer exists' })
  }

  req.userId = payload.sub
  return next()
})