import bcrypt from 'bcrypt'
import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false,
    },
    phone: {
      type: String,
      trim: true,
      default: '',
      maxlength: 40,
    },
    company: {
      type: String,
      trim: true,
      default: '',
      maxlength: 120,
    },
  },
  { timestamps: true },
)

userSchema.pre('save', async function hashModifiedPassword() {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 12)
  }
})

userSchema.set('toJSON', {
  transform(document, result) {
    delete result.password
    delete result.__v
    return result
  },
})

const User = mongoose.model('User', userSchema)

export default User