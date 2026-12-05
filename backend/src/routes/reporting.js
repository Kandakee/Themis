const express   = require('express')
const REPORTING = require('../data/reporting')

const router = express.Router()

// GET /api/reporting/:category
// Returns the 3 reporting pathways for a given incident category.
// Falls back to 'general' if the category is unknown.
router.get('/:category', (req, res) => {
  const { category } = req.params
  const data = REPORTING[category] || REPORTING.general

  res.json({
    category,
    pathways: Object.values(data),
  })
})

module.exports = router
