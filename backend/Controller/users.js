import bcrypt from 'bcrypt'
import asyncHandler from 'express-async-handler'
import User from '../Model/user.js'
import generateToken, { assertJwtConfiguration } from '../Config/generateToken.js'

const editableFields = ['name', 'email', 'password', 'phone', 'company']

function createError(message, statusCode) {
  const error = new Error(message)
  error.statusCode = statusCode
  return error
}

function normalizeEmail(email) {
  return email.trim().toLowerCase()
}

function validateProvidedFields(fields) {
  for (const [field, value] of Object.entries(fields)) {
    if (typeof value !== 'string') {
      throw createError(`${field} must be a string`, 400)
    }
  }
}

function getAllowedUpdates(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw createError('Request body must be an object', 400)
  }

  const updates = {}
  for (const field of editableFields) {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      updates[field] = body[field]
    }
  }

  if (Object.keys(updates).length === 0) {
    throw createError('Provide at least one supported field to update', 400)
  }
  if (Object.keys(body).some((field) => !editableFields.includes(field))) {
    throw createError('Request contains unsupported user fields', 400)
  }

  validateProvidedFields(updates)
  if (typeof updates.email === 'string') {
    updates.email = normalizeEmail(updates.email)
  }

  return updates
}

export const userReg = asyncHandler(async (req, res) => {
  assertJwtConfiguration()

  const { name, email, password, phone = '', company = '' } = req.body ?? {}
  if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
    throw createError('Name, email, and password are required', 400)
  }
  if (typeof phone !== 'string' || typeof company !== 'string') {
    throw createError('Phone and company must be strings', 400)
  }

  const normalizedEmail = normalizeEmail(email)
  if (await User.exists({ email: normalizedEmail })) {
    throw createError('An account with this email already exists', 409)
  }

  const user = await User.create({
    name,
    email: normalizedEmail,
    password,
    phone: phone.trim(),
    company: company.trim(),
  })
  return res.status(201).json({ user: user.toJSON(), token: generateToken(user._id) })
})

export const userSignin = asyncHandler(async (req, res) => {
  assertJwtConfiguration()

  const { email, password } = req.body ?? {}
  if (typeof email !== 'string' || typeof password !== 'string') {
    throw createError('Email and password are required', 400)
  }

  const user = await User.findOne({ email: normalizeEmail(email) }).select('+password')
  const passwordMatches = user ? await bcrypt.compare(password, user.password) : false
  if (!passwordMatches) {
    throw createError('Invalid email or password', 401)
  }

  return res.json({ user: user.toJSON(), token: generateToken(user._id) })
})

export const userGet = asyncHandler(async (req, res) => {
  const user = await User.findById(req.userId)
  if (!user) {
    throw createError('User not found', 404)
  }

  return res.json({ user })
})

export const userList = asyncHandler(async (req, res) => {
  const users = await User.find({ _id: { $ne: req.userId } })
    .select('name email phone company')
    .sort({ name: 1 })

  return res.json({ users })
})

export const userUpd = asyncHandler(async (req, res) => {
  const updates = getAllowedUpdates(req.body)
  const currentUser = await User.findById(req.userId)
  if (!currentUser) {
    throw createError('User not found', 404)
  }

  if (
    updates.email &&
    (await User.exists({ email: updates.email, _id: { $ne: currentUser._id } }))
  ) {
    throw createError('An account with this email already exists', 409)
  }

  Object.assign(currentUser, updates)
  await currentUser.save()

  return res.json({ user: currentUser })
})
export const userDel = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndDelete(req.userId)
  if (!user) {
    throw createError('User not found', 404)
  }

  return res.status(200).json({ message: 'Account deleted' })
})