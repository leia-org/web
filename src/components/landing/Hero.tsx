import React from 'react'
import Link from '@docusaurus/Link'
import clsx from 'clsx'

import LogoSpiral from './LogoSpiral'
import styles from './styles.module.css'

const CODE = `function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  for (const ch of s) {
    if (!t.includes(ch)) return false;
  }
  return true;
}`

const TESTS: Array<[name: string, passed: boolean]> = [
  ['empty strings', true],
  ['simple anagram', true],
  ['different lengths', true],
  ['same letters different counts', false],
  ['case sensitive mismatch', true],
  ['repeated letters', true],
]

const Hero: React.FC = () => (
  <section className={styles.hero}>
    <LogoSpiral className={styles.heroSpiral} />

    <div className={clsx(styles.wrap, styles.heroGrid)}>
      <div className={styles.heroText}>
        <h1>
          Learn with AI,
          <br />
          not from AI.
        </h1>
        <p>
          A LEIA is an AI character with a role, a personality and an exercise. Teachers design it. Students talk to it, in
          writing or out loud, and hand in their own work at the end.
        </p>
        <div className={styles.actions}>
          <a className={clsx(styles.button, styles.buttonAccent)} href="#cast">
            Talk to one now
          </a>
          <Link className={clsx(styles.button, styles.buttonGhost)} to="https://designer.leia.ovh/register">
            Create a teacher account
          </Link>
        </div>
      </div>

      <figure className={styles.scene}>
        <div className={styles.editor}>
          <pre className={styles.code}>
            <code>
              {CODE.split('\n').map((line, i) => (
                <span key={i} className={styles.codeLine}>
                  {line}
                </span>
              ))}
            </code>
          </pre>
          <ul className={styles.tests}>
            {TESTS.map(([name, passed], i) => (
              <li key={name} className={passed ? undefined : styles.testFailed} style={{ '--i': i } as React.CSSProperties}>
                <span aria-hidden="true">{passed ? '✓' : '✗'}</span>
                {name}
                <span className={styles.srOnly}>{passed ? ' passed' : ' failed'}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className={clsx(styles.bubble, styles.bubbleStudent)}>
          Hi Nora, I have written a first version. Could you run the tests on my code?
        </p>

        <div className={styles.reply}>
          <span className={styles.avatar} aria-hidden="true">
            <LogoSpiral still />
          </span>
          <div className={styles.replyBubbles}>
            <p className={clsx(styles.bubble, styles.bubbleOne)}>You have 5 passing and 1 failing.</p>
            <p className={clsx(styles.bubble, styles.bubbleTwo)}>
              A good next step is to ask yourself: are you counting how many times each character appears?
            </p>
            <span className={styles.typing} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>
        </div>

        <figcaption>Nora Aran, one of our featured LEIAs. Conversation recorded on the platform and shortened.</figcaption>
      </figure>
    </div>
  </section>
)

export default Hero
