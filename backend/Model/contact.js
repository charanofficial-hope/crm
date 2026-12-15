import mongoose from 'mongoose'

const contactSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    contactUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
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
      trim: true,
      lowercase: true,
      maxlength: 254,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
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

contactSchema.index(
  { owner: 1, contactUser: 1 },
  {
    unique: true,
    partialFilterExpression: { contactUser: { $type: 'objectId' } },
  },
)

const Contact = mongoose.model('Contact', contactSchema)

export default Contact