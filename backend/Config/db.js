import mongoose from 'mongoose'
import { mongoUri } from './env.js'

export default async function connectDatabase() {
  await mongoose.connect(mongoUri)
  console.log('Connected to MongoDB')
}
