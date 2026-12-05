/**
 * devServer.js — Development launcher with a temporary in-memory MongoDB.
 *
 * Starts a MongoMemoryServer (a real mongod binary, ephemeral), points
 * MONGO_URI at it, then starts the Express server. Data lives only for
 * the process lifetime — meant for development and demos, not production.
 *
 * Usage: npm run dev:db
 */
require('dotenv').config()

const { spawn } = require('child_process')

async function main() {
  const { MongoMemoryServer } = require('mongodb-memory-server')

  console.log('[dev:db] Starting in-memory MongoDB (first run downloads the binary)…')
  const mongod = await MongoMemoryServer.create({
    instance: { port: 27017, dbName: 'safesignal' },
  })
  const uri = mongod.getUri('safesignal')
  console.log(`[dev:db] ✅ In-memory MongoDB ready at ${uri}`)

  const env = {
    ...process.env,
    MONGO_URI: uri,
    JWT_SECRET: process.env.JWT_SECRET || 'dev-only-secret-not-for-production',
  }

  const server = spawn(process.execPath, ['src/server.js'], {
    env,
    stdio: 'inherit',
  })

  server.on('exit', async (code) => {
    console.log('[dev:db] Server exited, stopping MongoDB…')
    await mongod.stop()
    process.exit(code || 0)
  })

  const stop = async () => {
    server.kill('SIGTERM')
    setTimeout(() => process.exit(0), 500)
  }
  process.on('SIGINT', stop)
  process.on('SIGTERM', stop)
}

main().catch((err) => {
  console.error('[dev:db] Failed to start:', err.message)
  process.exit(1)
})
