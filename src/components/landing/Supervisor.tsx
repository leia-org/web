import React from 'react'
import Link from '@docusaurus/Link'
import clsx from 'clsx'

import styles from './styles.module.css'

const Supervisor: React.FC = () => (
  <section className={styles.supervisor} aria-labelledby="supervisor-title">
    <div className={clsx(styles.wrap, styles.supervisorGrid)}>
      <div>
        <h2 id="supervisor-title">And if they just ask for the answer?</h2>
        <p>
          Students will try. Add a supervisor, a second AI that reads the conversation in the background. You tell it in your own
          words what to look for. It flags the message for you and, if you want, reminds the student what the exercise is about.
        </p>
        <p>
          <Link to="/docs/teachers/designer/supervisor">How the supervisor works</Link>
        </p>
      </div>

      <dl className={styles.trail}>
        <div className={styles.trailRule}>
          <dt>What the teacher wrote</dt>
          <dd>
            Flag the student when they ask Helen for the class diagram, the list of classes or the solution, instead of eliciting
            the requirements with their own questions.
          </dd>
        </div>
        <div className={styles.trailNudge}>
          <dt>What the student got after asking for the solution</dt>
          <dd>
            <span>Please ask Helen about her needs and requirements instead of asking her to write the diagram for you.</span>
          </dd>
        </div>
      </dl>
    </div>
  </section>
)

export default Supervisor
