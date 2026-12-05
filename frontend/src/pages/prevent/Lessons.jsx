/**
 * Lessons.jsx — Educational lessons (Prevent module).
 *
 * Fetches lesson content from GET /api/lessons. Falls back to a small
 * built-in set if the API is unreachable (NFR-4).
 *
 * NOTE: Lesson content is a working draft — it is clearly marked
 * "pending review" and must be reviewed before public release.
 */
import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || ''

const FALLBACK_LESSONS = [
  {
    id: 'how-abuse-starts',
    title: 'How online abuse starts',
    minutes: 5,
    level: 'Beginner',
    summary: 'Abusive dynamics rarely begin with abuse. Learn the build-up most people miss.',
    sections: [
      { heading: 'The opening stage', paragraphs: [
        'Most online abuse begins with attention that feels positive: compliments, fast friendship, someone who listens. This stage is what makes early recognition hard.',
      ]},
      { heading: 'The turn', paragraphs: [
        'The turn usually arrives as a small test — a request for secrecy, a push for personal details, or a small guilt trip. Passing the test invites a bigger one.',
      ]},
    ],
    keyTakeaways: [
      'Speed and intensity are themselves a signal. Real trust builds slowly.',
      'A request for secrecy is one of the most consistent early warning signs.',
    ],
  },
]

export default function Lessons() {
  const [lessons, setLessons] = useState([])
  const [active, setActive] = useState(null)
  const [loading, setLoading] = useState(true)
  const [usedFallback, setUsedFallback] = useState(false)

  document.title = 'Lessons — Themis'

  useEffect(() => {
    let cancelled = false
    fetch(`${API_URL}/api/lessons`)
      .then(r => { if (!r.ok) throw new Error('API error'); return r.json() })
      .then(data => { if (!cancelled) { setLessons(data.lessons || []); setLoading(false) } })
      .catch(() => {
        if (cancelled) return
        setLessons(FALLBACK_LESSONS)
        setUsedFallback(true)
        setLoading(false)
      })
    return () => { cancelled = true }
  }, [])

  if (loading) {
    return (
      <section className="max-w-4xl mx-auto w-full px-gutter-lg py-12 md:py-section">
        <div className="flex items-center justify-center gap-3 py-16">
          <span className="material-symbols-outlined text-light-primary animate-spin" aria-hidden="true">progress_activity</span>
          <span className="font-body text-body-md text-light-on-surface-variant">Loading lessons…</span>
        </div>
      </section>
    )
  }

  const list = lessons.length ? lessons : FALLBACK_LESSONS
  const current = active ? (list.find(l => l.id === active) || null) : null

  return (
    <section className="max-w-4xl mx-auto w-full px-gutter-lg py-12 md:py-section flex flex-col gap-gutter-xl" aria-labelledby="lessons-heading">

      <div className="flex flex-col gap-gutter-sm">
        <span className="font-label text-label-md uppercase text-light-primary">Prevent / Lessons</span>
        <h1 id="lessons-heading" className="font-display text-display-lg-mobile md:text-2xl uppercase text-light-on-surface">Learn the patterns.</h1>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
          Short lessons on how online abuse works and how to interrupt it. Each one takes
          a few minutes to read.
        </p>
        <span className="inline-flex items-center gap-1.5 w-fit rounded-full border border-light-outline-variant bg-light-surface-container px-3 py-1 font-label text-label-md uppercase text-light-on-surface-variant">
          <span className="material-symbols-outlined text-label-lg" aria-hidden="true">edit_note</span>
          Draft content — pending review
        </span>
      </div>

      {usedFallback && (
        <div className="rounded-md border border-light-outline-variant bg-light-surface-container-low px-4 py-3 font-body text-body-sm text-light-on-surface-variant">
          Lessons could not be loaded from the server. A limited set is shown.
        </div>
      )}

      {/* Lesson list */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        {list.map(lesson => (
          <button
            key={lesson.id}
            onClick={() => setActive(lesson.id === active ? null : lesson.id)}
            aria-expanded={active === lesson.id}
            className={`h-full text-left rounded-lg border p-5 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 ${
              active === lesson.id
                ? 'border-light-primary bg-light-secondary-container'
                : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary/50 hover:bg-light-surface-container-low'
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-light-outline-variant bg-light-surface-container px-2.5 py-0.5 font-label text-label-md uppercase text-light-on-surface-variant">
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">schedule</span>
                {lesson.minutes} min
              </span>
              <span className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container px-2.5 py-0.5 font-label text-label-md uppercase text-light-on-surface-variant">
                {lesson.level}
              </span>
            </div>
            <h2 className="font-headline text-headline-sm text-light-on-surface mb-1">{lesson.title}</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">{lesson.summary}</p>
          </button>
        ))}
      </div>

      {/* Lesson detail */}
      {current && (
        <article
          className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden"
          aria-label={`Lesson: ${current.title}`}
        >
          <header className="border-b border-light-outline-variant px-6 py-5">
            <h2 className="font-headline text-headline-md text-light-on-surface">{current.title}</h2>
          </header>
          <div className="px-6 py-6 space-y-6">
            {current.sections.map((sec, i) => (
              <div key={i}>
                <h3 className="font-headline text-headline-sm text-light-on-surface mb-2">{sec.heading}</h3>
                {sec.paragraphs.map((p, j) => (
                  <p key={j} className="font-body text-body-md text-light-on-surface-variant mb-2 text-pretty">{p}</p>
                ))}
              </div>
            ))}
            <div className="rounded-md border border-light-outline-variant bg-light-surface-container-low px-5 py-4">
              <h3 className="font-label text-label-md uppercase text-light-on-surface-variant mb-2 flex items-center gap-2">
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">key</span>
                Key takeaways
              </h3>
              <ul className="space-y-1.5">
                {current.keyTakeaways.map((t, i) => (
                  <li key={i} className="flex items-start gap-2 font-body text-body-md text-light-on-surface">
                    <span className="text-light-primary mt-0.5 flex-shrink-0" aria-hidden="true">→</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      )}

    </section>
  )
}
