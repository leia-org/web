import React from 'react'
import Link from '@docusaurus/Link'
import clsx from 'clsx'

import cast from '../../data/cast.json'
import Portrait, { type PortraitName } from './Portrait'
import styles from './styles.module.css'

const CurtainCall: React.FC = () => (
  <section className={styles.curtain} aria-labelledby="curtain-title">
    <div className={clsx(styles.wrap, styles.curtainText)}>
      <h2 id="curtain-title">Who should your students meet?</h2>
      <div className={styles.actions}>
        <Link className={clsx(styles.button, styles.buttonAccent)} to="https://designer.leia.ovh/register">
          Create a teacher account
        </Link>
        <Link className={clsx(styles.button, styles.buttonGhost)} to="/docs/teachers/">
          Read the teacher guide
        </Link>
      </div>
    </div>
    <div className={styles.curtainRow} aria-hidden="true">
      {cast.map(({ id }) => (
        <Portrait key={id} name={id as PortraitName} />
      ))}
    </div>
  </section>
)

export default CurtainCall
