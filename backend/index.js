import app from './app.js'
import connectDatabase from './Config/db.js'
import { port } from './Config/env.js'

async function startServer() {
  await connectDatabase()

  app.listen(port, () => {
    console.log(`CRM API listening on port ${port}`)
  })
}

startServer().catch((error) => {
  console.error('Unable to start the CRM API:', error.message)
  process.exitCode = 1
})
