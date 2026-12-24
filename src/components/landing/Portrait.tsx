import React from 'react'
import clsx from 'clsx'

import { spiralPath } from './spiral'
import styles from './styles.module.css'

export type PortraitName = 'nora' | 'sara' | 'edgar' | 'timmy' | 'socrates' | 'maxine'

const INK = 'var(--portrait-ink)'
const PAPER = 'var(--portrait-paper)'

// Every head is drawn with the line of the logo: thick strokes, round ends and spirals.
const Curl: React.FC<{ x: number; y: number; r: number; dark?: boolean; start?: number; flip?: boolean }> = ({
  x,
  y,
  r,
  dark = false,
  start = 0,
  flip = false,
}) => (
  <g className={styles.curl}>
    <circle cx={x} cy={y} r={r} fill={dark ? INK : PAPER} stroke={INK} strokeWidth={dark ? 0 : 5} />
    <path d={spiralPath(x, y, r * 0.72, r > 18 ? 2 : 1.6, start, !flip)} fill="none" stroke={dark ? PAPER : INK} strokeWidth={dark ? 3 : 4} />
  </g>
)

const Shoulders: React.FC<{ fill?: string }> = ({ fill = PAPER }) => (
  <path d="M18 206C18 164 50 150 84 146L100 160L116 146C150 150 182 164 182 206Z" fill={fill} />
)

const Head: React.FC = () => (
  <>
    <path d="M85 120V148L100 162L115 148V120Z" fill={PAPER} />
    <ellipse cx="100" cy="92" rx="39" ry="44" fill={PAPER} />
  </>
)

const Eyes: React.FC<{ y?: number; gap?: number }> = ({ y = 94, gap = 15 }) => (
  <g className={styles.eyes} fill={INK} stroke="none">
    <circle cx={100 - gap} cy={y} r="4.5" />
    <circle cx={100 + gap} cy={y} r="4.5" />
  </g>
)

const FACES: Record<PortraitName, React.ReactNode> = {
  nora: (
    <>
      <Curl dark x={56} y={118} r={17} start={2} />
      <Curl dark x={145} y={118} r={17} start={1} flip />
      <Curl dark x={48} y={90} r={21} start={3} />
      <Curl dark x={153} y={88} r={21} flip />
      <Curl dark x={60} y={58} r={23} start={4} />
      <Curl dark x={142} y={56} r={23} start={2} flip />
      <Curl dark x={86} y={36} r={24} start={5} />
      <Curl dark x={117} y={35} r={24} start={1} flip />
      <Shoulders />
      <Head />
      <path d="M52 170V206M148 170V206" />
      <Curl dark x={77} y={58} r={16} start={3} />
      <Curl dark x={103} y={54} r={17} start={5} flip />
      <Curl dark x={127} y={62} r={14} start={1} />
      <Eyes y={96} />
      <path d="M77 83Q85 78 92 82M108 82Q115 78 123 83" />
      <path d="M100 97V106H95" />
      <path d="M86 117Q100 128 114 117" />
    </>
  ),
  sara: (
    <>
      <path d="M46 142C40 60 56 30 100 30C144 30 160 60 154 142L126 136V80H74V136Z" fill={INK} />
      <Shoulders />
      <Head />
      <path d="M60 90C58 58 74 46 100 46C126 46 142 58 140 90C128 82 112 78 92 64C84 76 74 84 60 90Z" fill={INK} />
      <Eyes y={99} />
      <path d="M76 88L93 92M124 88L107 92" />
      <path d="M100 101V110H95" />
      <path d="M88 121H112" />
      <Curl dark x={48} y={140} r={17} start={3} flip />
      <Curl dark x={152} y={140} r={17} />
      <path d="M84 147L70 172L88 178L84 206M116 147L130 172L112 178L116 206" />
    </>
  ),
  edgar: (
    <>
      <Shoulders fill={INK} />
      <path d="M78 146L100 206L122 146L100 160Z" fill={PAPER} />
      <Curl x={55} y={82} r={16} start={2} />
      <Curl x={145} y={82} r={16} start={1} flip />
      <Curl x={62} y={56} r={18} start={3} />
      <Curl x={138} y={56} r={18} flip />
      <Head />
      <Curl x={84} y={44} r={18} start={4} />
      <Curl x={114} y={43} r={19} start={1} flip />
      <Eyes y={96} gap={17} />
      <circle cx="83" cy="96" r="14" />
      <circle cx="117" cy="96" r="14" />
      <path d="M97 95Q100 92 103 95" />
      <path d="M71 77Q82 70 92 76M108 76Q118 70 129 77" strokeWidth="7" />
      <path d="M90 121Q100 128 111 120" />
      <path d="M100 162L80 151V174ZM100 162L120 151V174Z" fill={PAPER} />
    </>
  ),
  timmy: (
    <>
      <path d="M46 160C36 128 58 116 100 116C142 116 164 128 154 160Z" fill={PAPER} />
      <Shoulders />
      <Head />
      <path d="M58 92C52 70 58 58 52 44L72 48L78 28L96 40L112 22L122 42L144 34L140 56C146 68 146 80 142 92C136 84 134 76 132 68C112 74 88 72 70 66C66 76 64 86 58 92Z" fill={INK} />
      <Eyes y={92} />
      <path d="M77 80Q85 73 93 79M107 79Q115 73 123 80" />
      <path d="M100 94V103H105" />
      <path d="M82 111H118C117 126 108 131 100 131C92 131 83 126 82 111Z" fill={PAPER} />
      <path d="M84 164V190M116 164V190" />
      <Curl x={100} y={196} r={11} />
    </>
  ),
  socrates: (
    <>
      <Shoulders />
      <path d="M34 168C70 170 120 184 142 206M62 154C96 162 138 176 168 198" />
      <Curl x={60} y={80} r={12} start={2} />
      <Curl x={140} y={80} r={12} flip />
      <Head />
      <path d="M80 62Q100 56 120 62M86 72Q100 68 114 72" strokeWidth="4" />
      <Curl x={65} y={112} r={15} start={3} />
      <Curl x={135} y={112} r={15} start={1} flip />
      <Curl x={74} y={135} r={17} start={2} />
      <Curl x={126} y={135} r={17} flip />
      <Curl x={100} y={150} r={20} start={1} />
      <Curl x={88} y={116} r={12} start={5} />
      <Curl x={112} y={116} r={12} start={4} flip />
      <Eyes y={92} />
      <path d="M75 84Q84 74 93 82M107 82Q116 74 125 84" strokeWidth="6" />
      <path d="M100 91V102H94" />
    </>
  ),
  maxine: (
    <>
      <Curl x={100} y={27} r={24} start={1} />
      <path d="M55 100C46 62 66 42 100 42C134 42 154 62 145 100Z" fill={PAPER} />
      <Shoulders fill={INK} />
      <path d="M80 146L100 192L120 146L100 160Z" fill={PAPER} />
      <Head />
      <path d="M61 88C62 62 78 50 100 50C122 50 138 62 139 88C126 82 112 72 104 60C96 74 78 84 61 88Z" fill={PAPER} />
      <Eyes y={98} gap={17} />
      <path d="M68 90H97V98C97 106 91 110 83 110C74 110 69 104 68 90ZM132 90H103V98C103 106 109 110 117 110C126 110 131 104 132 90Z" />
      <path d="M97 95H103" />
      <path d="M88 122Q100 131 112 122" />
      <path d="M59 118V120M141 118V120" strokeWidth="9" />
    </>
  ),
}

const Portrait: React.FC<{ name: PortraitName; className?: string }> = ({ name, className }) => (
  <svg className={clsx(styles.portrait, className)} viewBox="10 0 180 200" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {FACES[name]}
  </svg>
)

export default Portrait
