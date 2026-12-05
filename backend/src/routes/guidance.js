const express  = require('express')
const GUIDANCE = require('../data/guidance')

const router = express.Router()

// GET /api/guidance
// Returns the list of all available situation categories.
router.get('/', (_req, res) => {
  const categories = Object.entries(GUIDANCE).map(([id, { label }]) => ({ id, label }))
  res.json({ categories })
})

// GET /api/guidance/:category
// Returns the full guidance object (label + 6 stages) for a given category.
router.get('/:category', (req, res) => {
  const { category } = req.params
  const data = GUIDANCE[category]

  if (!data) {
    return res.status(404).json({
      status: 'error',
      message: `No guidance found for category: "${category}". Valid categories: ${Object.keys(GUIDANCE).join(', ')}`,
    })
  }

  res.json({ category, ...data })
})

module.exports = router
