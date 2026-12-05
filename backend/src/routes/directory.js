const express   = require('express')
const DIRECTORY = require('../data/directory')

const router = express.Router()

// GET /api/directory
// Optional query params:
//   ?incident=blackmail   — filter by incident type
//   ?type=NGO             — filter by organisation type (case-insensitive)
router.get('/', (req, res) => {
  const { incident, type } = req.query

  let results = DIRECTORY

  if (incident && incident !== 'All') {
    results = results.filter(entry =>
      entry.incidentTypes.includes(incident.toLowerCase())
    )
  }

  if (type && type !== 'All') {
    results = results.filter(entry =>
      entry.type.toLowerCase() === type.toLowerCase()
    )
  }

  res.json({
    total: results.length,
    filters: { incident: incident || null, type: type || null },
    entries: results,
  })
})

module.exports = router
