import React from 'react'
import Link from '@docusaurus/Link'
import clsx from 'clsx'

import styles from './styles.module.css'

const DETAILS = [
  {
    title: 'Watch it live',
    text: 'See who has joined and open any conversation while it happens.',
    to: '/docs/teachers/workbench/live-and-spectate',
  },
  {
    title: 'Grade with a rubric',
    text: 'Compare the work with your solution or score it against your own criteria.',
    to: '/docs/teachers/designer/rubrics',
  },
  {
    title: 'Code next to the chat',
    text: 'Give students an editor with tests that the character can read and run.',
    to: '/docs/teachers/designer/widgets',
  },
  {
    title: 'Hold a meeting',
    text: 'Put several characters in one conversation, each with their own interests.',
    to: '/docs/tutorials/multi-leia-simulation',
  },
  {
    title: 'Read everything later',
    text: 'Keep transcripts, submissions and scores, and download them as CSV.',
    to: '/docs/teachers/workbench/results-and-export',
  },
]

const Details: React.FC = () => (
  <section className={clsx(styles.wrap, styles.details)} aria-labelledby="details-title">
    <h2 id="details-title">Also in LEIA</h2>
    <ul>
      {DETAILS.map(({ title, text, to }) => (
        <li key={title}>
          <Link to={to}>{title}</Link>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  </section>
)

export default Details
