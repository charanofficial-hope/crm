export default function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error)
  }

  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ message: error.message })
  }
  if (error.code === 11000) {
    const message = error.keyPattern?.contactUser
      ? 'This user is already in your contacts'
      : 'An account with this email already exists'
    return res.status(409).json({ message })
  }

  const statusCode = Number.isInteger(error.statusCode) ? error.statusCode : 500
  if (statusCode >= 500) {
    console.error(error)
  }
  return res.status(statusCode).json({
    message: statusCode >= 500 ? 'Internal server error' : error.message,
  })
}
