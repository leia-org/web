import React, { useEffect, useRef, useState } from 'react'
import Link from '@docusaurus/Link'
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl'
import { Pause, Play } from 'lucide-react'
import clsx from 'clsx'

import styles from './styles.module.css'

// Short clips cut from the docs demo videos; the files live in static/landing-clips.
const STEPS = [
  {
    clip: 'design-assistant',
    title: 'Describe the activity',
    text: 'Tell the AI assistant what you want to teach. It drafts the character, how it behaves and the exercise, and you correct it.',
    alt: 'The AI assistant of the Designer writing a new LEIA',
    link: '/docs/teachers/designer/create-leia',
    linkText: 'Create a LEIA',
  },
  {
    clip: 'design-from-this',
    title: 'Or start from one that works',
    text: 'Open any LEIA in the library, press Design from this and change what you need. Try it yourself before your students do.',
    alt: 'A new LEIA started from an existing one with Design from this',
    link: '/docs/tutorials/create-from-featured',
    linkText: 'Follow the tutorial',
  },
  {
    clip: 'configure-replication',
    title: 'Set it up for your class',
    text: 'Choose the language model, decide whether students hand in a solution and whether it is graded, and set a time limit.',
    alt: 'A replication being created and configured in the Workbench',
    link: '/docs/teachers/workbench/replication-settings',
    linkText: 'See the settings',
  },
  {
    clip: 'student-session',
    title: 'Share the code',
    text: 'Students join with an email and the code. They talk, submit their answer and read the feedback straight away.',
    alt: 'A student talking to a LEIA, submitting a diagram and reading the evaluation',
    link: '/docs/teachers/workbench/students',
    linkText: 'What students see',
  },
]

const Steps: React.FC = () => {
  const { withBaseUrl } = useBaseUrlUtils()
  const [active, setActive] = useState(0)
  const [chosen, setChosen] = useState(false)
  const [visible, setVisible] = useState(false)
  // Starts paused so the server render and people who prefer reduced motion get a still picture.
  const [paused, setPaused] = useState(true)
  const video = useRef<HTMLVideoElement>(null)
  // Observed instead of the video, which is replaced on every step.
  const screen = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLOListElement>(null)

  useEffect(() => {
    setPaused(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 })
    if (screen.current) observer.observe(screen.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const element = video.current
    if (!element) return
    if (visible && !paused) {
      element.play().catch(() => setPaused(true))
    } else {
      element.pause()
    }
  }, [visible, paused, active])

  const setProgress = (value: number) => list.current?.style.setProperty('--progress', String(value))

  const show = (index: number) => {
    setProgress(0)
    setActive(index)
  }

  return (
    <section className={clsx(styles.wrap, styles.steps)} aria-labelledby="steps-title">
      <h2 id="steps-title">From an idea to a class using it</h2>

      <div className={styles.stepsGrid}>
        <ol ref={list} className={styles.stepList}>
          {STEPS.map(({ title, text, link, linkText }, i) => (
            <li key={title} className={clsx(styles.step, i === active && styles.stepActive)}>
              <button
                type="button"
                aria-pressed={i === active}
                onClick={() => {
                  setChosen(true)
                  setPaused(false)
                  show(i)
                }}>
                {title}
              </button>
              <p>
                {text} <Link to={link}>{linkText}</Link>
              </p>
            </li>
          ))}
        </ol>

        <div ref={screen} className={styles.screen}>
          <video
            ref={video}
            key={STEPS[active].clip}
            src={withBaseUrl(`/landing-clips/${STEPS[active].clip}.mp4`)}
            poster={withBaseUrl(`/landing-clips/${STEPS[active].clip}-poster.webp`)}
            aria-label={STEPS[active].alt}
            width={1280}
            height={608}
            muted
            playsInline
            preload="none"
            loop={chosen}
            onTimeUpdate={({ currentTarget: v }) => setProgress(v.duration ? v.currentTime / v.duration : 0)}
            onEnded={() => show((active + 1) % STEPS.length)}
          />
          <button type="button" className={styles.playPause} onClick={() => setPaused(!paused)}>
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
            {paused ? 'Play' : 'Pause'}
          </button>
        </div>
      </div>
    </section>
  )
}

export default Steps
