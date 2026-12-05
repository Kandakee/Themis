/**
 * Home.jsx — Themis landing page.
 * Applies the Themis visual system: editorial typography, rose-quartz palette,
 * dashed hairlines, and the interactive Three.js hero/band scenes.
 */
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

const API_URL = import.meta.env.VITE_API_URL || ''

function ApiStatus() {
  const [status, setStatus] = useState('loading') // loading | ok | error
  const [message, setMessage] = useState('')

  useEffect(() => {
    let cancelled = false
    fetch(`${API_URL}/api/health`)
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return
        setStatus('ok')
        setMessage(data.message || 'API connected')
      })
      .catch(() => {
        if (cancelled) return
        setStatus('error')
        setMessage('API offline (start backend to enable live features)')
      })
    return () => { cancelled = true }
  }, [])

  if (status === 'loading') {
    return (
      <span className="inline-flex items-center gap-2 font-label text-label-md text-light-on-surface-variant">
        <span className="inline-block w-2 h-2 rounded-full bg-light-outline animate-pulse" aria-hidden="true" />
        CHECKING API…
      </span>
    )
  }

  if (status === 'ok') {
    return (
      <span className="inline-flex items-center gap-2 font-label text-label-md text-light-tertiary">
        <span className="inline-block w-2 h-2 rounded-full bg-light-tertiary" aria-hidden="true" />
        {message.toUpperCase()}
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-2 font-label text-label-md text-light-on-surface-variant">
      <span className="inline-block w-2 h-2 rounded-full bg-light-outline-variant" aria-hidden="true" />
      {message.toUpperCase()}
    </span>
  )
}

function useBandScene(canvasRef) {
  useEffect(() => {
    const THREE = window.THREE
    const canvas = canvasRef.current
    if (!THREE || !canvas) return

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setClearColor(0x111213, 1)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
    camera.position.set(0, 0, 5.4)

    scene.add(new THREE.AmbientLight(0xffffff, 0.55))
    const roseLight = new THREE.PointLight(0xffb2b7, 2.4, 18)
    roseLight.position.set(2.5, 2.5, 4)
    scene.add(roseLight)
    const deepLight = new THREE.PointLight(0xbe123c, 1.8, 18)
    deepLight.position.set(-3, -2, 3)
    scene.add(deepLight)

    const wheelGroup = new THREE.Group()
    scene.add(wheelGroup)

    const rimMat = new THREE.MeshStandardMaterial({ color: 0xffb2b7, roughness: 0.24, metalness: 0.55 })
    const spokeMat = new THREE.MeshStandardMaterial({ color: 0xbe123c, roughness: 0.3, metalness: 0.5 })

    const wheelRim = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.065, 20, 96), rimMat)
    wheelGroup.add(wheelRim)

    const innerRim = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.035, 16, 64), spokeMat)
    wheelGroup.add(innerRim)

    for (let i = 0; i < 8; i++) {
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.85, 8), spokeMat)
      spoke.rotation.z = (i * Math.PI) / 4
      wheelGroup.add(spoke)
    }

    const hub = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.36, 0),
      new THREE.MeshStandardMaterial({ color: 0xffd0d2, roughness: 0.18, metalness: 0.6 })
    )
    wheelGroup.add(hub)

    const outerMeasure = new THREE.Mesh(
      new THREE.TorusGeometry(1.92, 0.025, 16, 120),
      new THREE.MeshBasicMaterial({ color: 0xaa888a, wireframe: true })
    )
    scene.add(outerMeasure)

    function resize() {
      const w = canvas.clientWidth || 460
      const h = canvas.clientHeight || 224
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    window.addEventListener('resize', resize)

    const clock = new THREE.Clock()
    let raf = 0
    let disposed = false

    function renderFrame() {
      if (disposed) return
      const t = clock.getElapsedTime()
      wheelGroup.rotation.z = t * 0.32
      wheelGroup.rotation.y = Math.sin(t * 0.5) * 0.28
      wheelGroup.rotation.x = Math.cos(t * 0.4) * 0.18
      hub.rotation.y = t * 0.9
      outerMeasure.rotation.z = -t * 0.2
      outerMeasure.rotation.x = 0.4 + Math.sin(t * 0.45) * 0.15
      renderer.render(scene, camera)
      raf = requestAnimationFrame(renderFrame)
    }

    if (prefersReduced) {
      renderer.render(scene, camera)
    } else {
      renderFrame()
    }

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      renderer.dispose()
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose()
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose())
          else obj.material.dispose()
        }
      })
    }
  }, [canvasRef])
}

export default function Home() {
  const bandCanvasRef = useRef(null)
  useBandScene(bandCanvasRef)

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface" id="main-content">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="max-w-5xl mx-auto px-gutter-lg pt-20 pb-24 md:pt-28 md:pb-32 text-center flex flex-col items-center gap-gutter-lg">
          <span role="status" className="inline-flex items-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface px-3.5 py-1.5 font-label text-label-md uppercase">
            <span aria-hidden="true" className="inline-block w-2 h-2 rounded-full bg-light-primary"></span>
            <span>Mental Health &amp; Crisis Support</span>
          </span>

          <h1 className="font-display text-display-xl-mobile md:text-display-xl uppercase text-light-on-surface text-balance max-w-4xl">
            You&apos;re not alone.<br />
            <span className="text-light-primary">Themis</span> is here.
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant max-w-xl text-pretty">
            A platform to help individuals, families, and communities prevent crises, respond with confidence, and find the support they need.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-2">
            <Link
              to="/help-now"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-light-on-surface text-light-surface px-7 py-3.5 font-body text-label-lg hover:bg-light-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
            >
              <span>Get Help Now</span>
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">arrow_forward</span>
            </Link>

            <a
              href="#prevent"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-light-surface border border-light-outline-variant text-light-on-surface px-7 py-3.5 font-body text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
            >
              <span>Learn More</span>
            </a>
          </div>

          <p className="font-label text-label-md text-light-on-surface-variant tabular-nums pt-2">
            FREE &amp; CONFIDENTIAL · 24/7 LIFELINE: CALL OR TEXT 988
          </p>

          {/* Themis Statue Hero Showcase */}
          <div className="w-full max-w-md mt-4 rounded-xl border border-light-outline-variant bg-band overflow-hidden">
            <img
              src="https://lh3.googleusercontent.com/aida/ALJJyrDUis7uGXr-ouoNsku_ZQhAzVXU5ZM-yi1HbVv5KTDCOnV01vMKTLSnCR4zcm_vpgZoN7MqXZVMh1NghC3K6eFSceXut6_PVV4S3T9YeqG28ExtENfaHV-MGRmTJVXZ4ghpSiSbHAqgpzmkqbkroltenIP7NoKuK75LoADljcNfoP-A409pFPuMb-Fiw4rlXfaBeVDT1OI9YtcD-_psfr0S_JADp2QUV7fx4wqtYb4X4EehFk1FXUnSSdk"
              alt="Classical statue of Themis holding the scales of balance and sword"
              className="w-full max-h-[540px] object-contain mx-auto block"
              loading="eager"
              decoding="async"
            />
          </div>

          <div className="pt-2">
            <ApiStatus />
          </div>
        </section>

        {/* Three Pillars */}
        <section id="prevent" className="border-t border-light-outline-variant bg-light-surface-container-low py-section">
          <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm max-w-2xl">
                <span className="font-label text-label-md uppercase text-light-primary">Three Pillars of Care</span>
                <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-light-on-surface text-balance">
                  Built for every stage of support.
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-sm text-pretty">
                Whether you are navigating a difficult night yourself or organizing care for a family or neighborhood, every tool is one click away.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              <article className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-secondary-container text-light-on-secondary-container">
                      <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">health_and_safety</span>
                    </span>
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">01 / PREVENT</span>
                  </header>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">Prevent Crises Early</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Recognize early warning signs, build personalized safety plans, and establish daily check-in routines for individuals and households.
                  </p>
                </div>
                <Link to="/prevent" className="inline-flex items-center gap-1.5 font-body text-label-lg text-light-primary hover:underline decoration-1 underline-offset-4 w-fit">
                  <span>Explore prevention guides</span>
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_forward</span>
                </Link>
              </article>

              <article id="respond" className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-secondary-container text-light-on-secondary-container">
                      <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">support_agent</span>
                    </span>
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">02 / RESPOND</span>
                  </header>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">Respond with Confidence</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Calm, step-by-step de-escalation prompts and conversation scripts so family members and peers know exactly what to say in urgent moments.
                  </p>
                </div>
                <Link to="/connect-respond" className="inline-flex items-center gap-1.5 font-body text-label-lg text-light-primary hover:underline decoration-1 underline-offset-4 w-fit">
                  <span>View response playbooks</span>
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_forward</span>
                </Link>
              </article>

              <article id="connect" className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-secondary-container text-light-on-secondary-container">
                      <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">diversity_3</span>
                    </span>
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">03 / CONNECT</span>
                  </header>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">Connect to Local Care</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Find verified mobile crisis teams, peer-led support groups, and sliding-scale clinics in your neighborhood without dead links.
                  </p>
                </div>
                <Link to="/connect-respond/directory" className="inline-flex items-center gap-1.5 font-body text-label-lg text-light-primary hover:underline decoration-1 underline-offset-4 w-fit">
                  <span>Find local support</span>
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_forward</span>
                </Link>
              </article>
            </div>
          </div>
        </section>

        {/* Dark Contrast Band */}
        <section className="bg-band text-band-fg py-section">
          <div className="max-w-6xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-label text-label-md uppercase text-band-accent">From first signal to steady ground</span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-band-fg text-balance">
                Four clear steps when seconds matter.
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                In a crisis, complicated menus get in the way. Themis guides you straight to the right level of care—whether you need someone to talk to right now or a plan for tomorrow.
              </p>
              <div className="mt-2 rounded-lg border border-dark-outline-variant bg-dark-surface-container-lowest overflow-hidden">
                <canvas ref={bandCanvasRef} aria-label="Interactive 3D rose-quartz signal beacon" className="w-full h-56 block" />
              </div>
            </div>

            <div className="lg:col-span-7 border-t border-dark-outline-variant">
              {[
                { num: '01 / CHECK', title: 'Assess safety', desc: 'Quickly determine if someone needs immediate 988 crisis intervention, a mobile crisis team, or a calm check-in.' },
                { num: '02 / PLAN',  title: 'Open a safety plan', desc: 'Keep trusted contacts, grounding exercises, and warning-sign triggers in one accessible place.' },
                { num: '03 / ACT',   title: 'Reach trained support', desc: 'Connect directly via call, text, or web chat with zero sign-up walls or intake delays.' },
                { num: '04 / FOLLOW',title: 'Sustain care', desc: 'Coordinate ongoing peer groups, family workshops, and local clinics after the immediate moment passes.' },
              ].map((step) => (
                <div key={step.num} className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-md py-6 border-b border-dark-outline-variant items-baseline">
                  <span className="sm:col-span-2 font-label text-label-md text-band-accent tabular-nums">{step.num}</span>
                  <h3 className="sm:col-span-5 font-headline text-headline-sm text-band-fg">{step.title}</h3>
                  <p className="sm:col-span-5 font-body text-body-sm text-dark-on-surface-variant">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Balanced Dual-Audience Support Pathways */}
        <section id="help-now" className="py-section bg-light-surface">
          <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-label text-label-md uppercase text-light-primary">Immediate &amp; Ongoing Pathways</span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-light-on-surface text-balance">
                Help for you. Tools for your community.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
              {/* Individuals */}
              <article className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-low p-gutter-xl flex flex-col justify-between gap-gutter-xl">
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-md uppercase text-light-primary">For individuals in distress</span>
                    <span role="status" className="inline-flex items-center justify-center rounded-full bg-light-secondary-container text-light-on-secondary-container px-2.5 py-0.5 font-label text-label-md tabular-nums">
                      24/7 FREE
                    </span>
                  </header>
                  <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                    Talk or text with someone right now.
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    You do not have to carry this alone. Trained, compassionate counselors are available at any hour—no account or insurance required.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-2">
                    <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-4 flex flex-col gap-1">
                      <span className="font-label text-label-md text-light-on-surface-variant">SUICIDE &amp; CRISIS LIFELINE</span>
                      <span className="font-headline text-headline-md text-light-on-surface tabular-nums">Call or Text 988</span>
                    </div>
                    <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-4 flex flex-col gap-1">
                      <span className="font-label text-label-md text-light-on-surface-variant">CRISIS TEXT LINE</span>
                      <span className="font-headline text-headline-md text-light-on-surface tabular-nums">Text HOME to 741741</span>
                    </div>
                  </div>
                </div>

                <footer className="flex flex-wrap items-center gap-gutter-md">
                  <a href="tel:988" className="inline-flex items-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
                    <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">call</span>
                    <span>Call 988 Now</span>
                  </a>
                  <Link to="/help-now" className="inline-flex items-center gap-2 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface px-6 py-3 font-body text-label-lg hover:bg-light-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
                    <span>View all crisis options</span>
                  </Link>
                </footer>
              </article>

              {/* Families & Community */}
              <article className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-low p-gutter-xl flex flex-col justify-between gap-gutter-xl">
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-md uppercase text-light-tertiary">For families &amp; communities</span>
                    <span className="font-label text-label-md text-light-on-surface-variant">TOOLKITS</span>
                  </header>
                  <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                    Support a loved one or equip your community.
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Access practical guides for parents, educators, and neighborhood leaders to spot warning signs early and coordinate local crisis response.
                  </p>

                  <ul className="flex flex-col gap-gutter-sm pt-2 border-t border-light-outline-variant">
                    <li className="flex items-center justify-between py-2 border-b border-light-outline-variant gap-4">
                      <span className="font-body text-body-md text-light-on-surface">Family De-Escalation &amp; Listening Guide</span>
                      <span className="font-label text-label-md text-light-primary shrink-0">5 MIN READ</span>
                    </li>
                    <li className="flex items-center justify-between py-2 border-b border-light-outline-variant gap-4">
                      <span className="font-body text-body-md text-light-on-surface">Shared Household Safety Plan Template</span>
                      <span className="font-label text-label-md text-light-primary shrink-0">WORKSHEET</span>
                    </li>
                    <li className="flex items-center justify-between py-2 gap-4">
                      <span className="font-body text-body-md text-light-on-surface">School &amp; Community Responder Directory</span>
                      <span className="font-label text-label-md text-light-primary shrink-0">LOCAL</span>
                    </li>
                  </ul>
                </div>

                <footer>
                  <Link to="/prevent" className="inline-flex items-center gap-2 rounded-full bg-light-on-surface text-light-surface px-6 py-3 font-body text-label-lg hover:bg-light-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
                    <span>Browse Community Toolkits</span>
                    <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">arrow_forward</span>
                  </Link>
                </footer>
              </article>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-light-outline-variant bg-light-surface-container-low py-section">
          <div className="max-w-6xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
            <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md uppercase text-light-primary">Questions</span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-light-on-surface">
                Before you reach out.
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Clear answers about privacy, cost, and what happens when you connect with support.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="border-t border-light-outline-variant">
                <details name="faq-group" open className="group border-b border-light-outline-variant py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-headline text-headline-sm text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm">
                    <span>Is Themis free and confidential?</span>
                    <span className="material-symbols-outlined text-light-on-surface-variant transition-transform duration-surface-enter group-open:rotate-180" aria-hidden="true">expand_more</span>
                  </summary>
                  <div className="pt-3 pr-8">
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Yes. Every prevention guide, response playbook, and crisis connection on Themis is free to use. Conversations with 988 and Crisis Text Line are confidential and do not require an account.
                    </p>
                  </div>
                </details>

                <details name="faq-group" className="group border-b border-light-outline-variant py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-headline text-headline-sm text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm">
                    <span>I&apos;m worried about someone else. Can I still call or use these tools?</span>
                    <span className="material-symbols-outlined text-light-on-surface-variant transition-transform duration-surface-enter group-open:rotate-180" aria-hidden="true">expand_more</span>
                  </summary>
                  <div className="pt-3 pr-8">
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Yes. Crisis counselors also support family members, friends, and community organizers who are helping someone else through a mental health crisis.
                    </p>
                  </div>
                </details>

                <details name="faq-group" className="group border-b border-light-outline-variant py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-headline text-headline-sm text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm">
                    <span>What happens when I call or text 988?</span>
                    <span className="material-symbols-outlined text-light-on-surface-variant transition-transform duration-surface-enter group-open:rotate-180" aria-hidden="true">expand_more</span>
                  </summary>
                  <div className="pt-3 pr-8">
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      You are routed to a trained counselor at a local or national crisis center who listens without judgment, helps you stay safe in the moment, and shares nearby resources if you want them.
                    </p>
                  </div>
                </details>

                <details name="faq-group" className="group border-b border-light-outline-variant py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-headline text-headline-sm text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm">
                    <span>How can schools or local organizations partner with Themis?</span>
                    <span className="material-symbols-outlined text-light-on-surface-variant transition-transform duration-surface-enter group-open:rotate-180" aria-hidden="true">expand_more</span>
                  </summary>
                  <div className="pt-3 pr-8">
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Community groups can adopt our open prevention workshops, distribute printable safety plans, and list verified local peer-support programs in our regional directory.
                    </p>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="border-t border-light-outline-variant bg-light-surface py-section text-center">
          <div className="max-w-4xl mx-auto px-gutter-lg flex flex-col items-center gap-gutter-lg">
            <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-light-on-surface text-balance">
              Support is one step away.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-xl text-pretty">
              Reach out for immediate crisis care or explore prevention resources built for your family and community.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-gutter-md">
              <Link to="/help-now" className="inline-flex items-center justify-center gap-2 rounded-full bg-light-on-surface text-light-surface px-7 py-3.5 font-body text-label-lg hover:bg-light-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
                <span>Get Help Now</span>
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">arrow_forward</span>
              </Link>
              <Link to="/prevent" className="inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface px-7 py-3.5 font-body text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
                <span>Explore Prevention</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
