import React from 'react'
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl'
import clsx from 'clsx'

import universities from '../../data/universities.json'
import styles from './styles.module.css'

const Universities: React.FC = () => {
  const { withBaseUrl } = useBaseUrlUtils()

  return (
    <section className={styles.universities} aria-labelledby="used-at">
      <div className={clsx(styles.wrap, styles.universitiesRow)}>
        <h2 id="used-at">Used at</h2>
        <ul>
          {universities.map(({ name, logo }) => (
            <li key={name}>
              <img src={withBaseUrl(logo)} alt="" height={56} loading="lazy" />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Universities
