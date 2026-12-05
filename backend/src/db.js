/**
 * db.js — MongoDB connection bootstrap.
 *
 * Connects once on startup via MONGO_URI. The server starts even if
 * MongoDB is unavailable — routes that need the DB return a 503 when
 * the connection is not ready, while static-data routes (guidance,
 * directory, analyze, etc.) are unaffected.
 */
const mongoose = require('mongoose')

let isConnected = false

async function connectDB() {
  if (isConnected) return

  const uri = process.env.MONGO_URI
  if (!uri) {
    console.warn('[db] MONGO_URI not set — database features disabled')
    return
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    })
    isConnected = true
    console.log('[db] ✅ MongoDB connected')
  } catch (err) {
    console.error('[db] ❌ MongoDB connection failed:', err.message)
    // Do not throw — let the server start without DB
  }

  mongoose.connection.on('disconnected', () => {
    isConnected = false
    console.warn('[db] MongoDB disconnected')
  })
  mongoose.connection.on('reconnected', () => {
    isConnected = true
    console.log('[db] MongoDB reconnected')
  })
}

function getIsConnected() {
  return isConnected
}

module.exports = { connectDB, getIsConnected }
