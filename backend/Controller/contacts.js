import asyncHandler from 'express-async-handler'
import Contact from '../Model/contact.js'
import User from '../Model/user.js'

function createError(message, statusCode) {
  const error = new Error(message)
  error.statusCode = statusCode
  return error
}

function getContactUserId(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw createError('Request body must be an object', 400)
  }
  if (Object.keys(body).some((field) => field !== 'userId')) {
    throw createError('Only userId is supported when adding a contact', 400)
  }

  const { userId } = body
  if (typeof userId !== 'string' || !/^[a-f\d]{24}$/i.test(userId)) {
    throw createError('A valid userId is required', 400)
  }
  return userId
}

export const contactList = asyncHandler(async (req, res) => {
  const contacts = await Contact.find({ owner: req.userId }).sort({ createdAt: -1 })
  return res.json({ contacts })
})

export const contactCreate = asyncHandler(async (req, res) => {
  const userId = getContactUserId(req.body)
  if (userId.toLowerCase() === req.userId.toLowerCase()) {
    throw createError('You cannot add your own account as a contact', 400)
  }

  const user = await User.findById(userId).select('name email phone company')
  if (!user) {
    throw createError('User not found', 404)
  }

  if (await Contact.exists({ owner: req.userId, contactUser: user._id })) {
    throw createError('This user is already in your contacts', 409)
  }

  const contact = await Contact.create({
    owner: req.userId,
    contactUser: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    company: user.company,
  })
  return res.status(201).json({ contact })
})

export const contactGet = asyncHandler(async (req, res) => {
  const contact = await Contact.findOne({ _id: req.params.contactId, owner: req.userId })
  if (!contact) {
    throw createError('Contact not found', 404)
  }

  return res.json({ contact })
})

export const contactDelete = asyncHandler(async (req, res) => {
  const contact = await Contact.findOneAndDelete({
    _id: req.params.contactId,
    owner: req.userId,
  })
  if (!contact) {
    throw createError('Contact not found', 404)
  }

  return res.json({ message: 'Contact deleted' })
})