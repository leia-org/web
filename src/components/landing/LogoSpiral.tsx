import React from 'react'

import styles from './styles.module.css'

// The LEIA logo as strokes instead of a filled shape, so it can be drawn on load.
const LogoSpiral: React.FC<{ className?: string; still?: boolean }> = ({ className, still = false }) => (
  <svg className={className} viewBox="263 262 628 628" fill="none" stroke="currentColor" strokeWidth="42" strokeLinecap="round" aria-hidden="true">
    <path className={still ? undefined : styles.drawRing} pathLength={1} d="M420 331A291 291 0 0 1 734 821A291 291 0 0 1 420 331" />
    <path
      className={still ? undefined : styles.drawCurl}
      pathLength={1}
      d="M420 331C446 325 476 321 505 322C617 322 708 420 708 540C708 652 630 742 534 742C444 742 372 666 372 572C372 486 432 417 505 417C570 417 623 472 623 540C623 600 583 648 533 648C491 648 457 614 457 572C457 538 478 510 505 510C526 510 541 526 540 552"
    />
    <path className={still ? undefined : styles.drawTail} pathLength={1} d="M707 520C704 452 732 399 776 399C802 399 818 414 832 440" />
  </svg>
)

export default LogoSpiral
