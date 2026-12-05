/**
 * lessons.js — Educational lesson content.
 * GET /api/lessons     → all lessons
 * GET /api/lessons/:id → single lesson
 */
const express = require('express')
const { LESSONS } = require('../data/lessons')

const router = express.Router()

router.get('/', (req, res) => {
  res.json({ status: 'ok', lessons: LESSONS })
})

router.get('/:id', (req, res) => {
  const lesson = LESSONS.find(l => l.id === req.params.id)
  if (!lesson) return res.status(404).json({ status: 'error', message: 'Lesson not found.' })
  res.json({ status: 'ok', lesson })
})

module.exports = router
