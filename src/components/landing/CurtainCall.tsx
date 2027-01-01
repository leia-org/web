import React from 'react'
import Link from '@docusaurus/Link'
import clsx from 'clsx'

import LogoSpiral from './LogoSpiral'
import styles from './styles.module.css'

const CurtainCall: React.FC = () => (
  <section className={styles.curtain} aria-labelledby="curtain-title">
    <LogoSpiral className={styles.curtainSpiral} />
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
  </section>
)

export default CurtainCall
