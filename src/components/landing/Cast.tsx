import React from 'react'
import Link from '@docusaurus/Link'
import { MessageSquare, Mic } from 'lucide-react'
import clsx from 'clsx'

import cast from '../../data/cast.json'
import Portrait, { type PortraitName } from './Portrait'
import styles from './styles.module.css'

const demoUrl = (code: string): string => `https://workbench.leia.ovh/?code=${code}&email=_test_demo`

const Cast: React.FC = () => (
  <section id="cast" className={styles.cast} aria-labelledby="cast-title">
    <div className={clsx(styles.wrap, styles.sectionHead)}>
      <h2 id="cast-title">Pick someone to talk to</h2>
      <p>
        These are live activities, the same ones a student would open. You don’t need an account, and every visit starts from
        zero. For voice, allow the microphone when the browser asks.
      </p>
    </div>

    <ul className={styles.castGrid}>
      {cast.map(({ id, name, role, pitch, text, voice }) => (
        <li key={id} className={styles.tile}>
          <div className={styles.tileText}>
            <h3>{name}</h3>
            <p className={styles.tileRole}>{role}</p>
            <p>{pitch}</p>
          </div>
          <div className={styles.tileLinks}>
            <Link href={demoUrl(text)} aria-label={`Chat with ${name}`}>
              <MessageSquare size={18} aria-hidden="true" />
              Chat
            </Link>
            <Link href={demoUrl(voice)} aria-label={`Voice conversation with ${name}`}>
              <Mic size={18} aria-hidden="true" />
              Voice
            </Link>
          </div>
          <Portrait name={id as PortraitName} className={styles.tilePortrait} />
        </li>
      ))}
    </ul>

    <div className={clsx(styles.wrap, styles.castMore)}>
      There are nine in total, and teachers can copy any of them. <Link to="/docs/featured-leias/">See all the featured LEIAs</Link>
    </div>
  </section>
)

export default Cast
