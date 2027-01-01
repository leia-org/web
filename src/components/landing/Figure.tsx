import React from 'react'
import clsx from 'clsx'

import styles from './styles.module.css'

export type FigureName = 'nora' | 'sara' | 'edgar' | 'timmy' | 'socrates' | 'maxine'

const INK = '#17131f'
const PAPER = '#ffffff'

// A line that is drawn when the figure scrolls into view.
const Line: React.FC<React.SVGProps<SVGPathElement>> = (props) => <path className={styles.figureLine} pathLength={1} {...props} />

const Label: React.FC<{ x: number; y: number; size?: number; children: React.ReactNode }> = ({ x, y, size = 19, children }) => (
  <text x={x} y={y} fontSize={size} fontWeight="700" textAnchor="middle" fill={INK} stroke="none">
    {children}
  </text>
)

const Cell: React.FC<{ x: number; y: number; w?: number; children: React.ReactNode }> = ({ x, y, w = 38, children }) => (
  <>
    <rect x={x} y={y} width={w} height="38" rx="3" fill={PAPER} />
    <Label x={x + w / 2} y={y + 26}>
      {children}
    </Label>
  </>
)

const ClassBox: React.FC<{ x: number; y: number; dashed?: boolean }> = ({ x, y, dashed = false }) => (
  <>
    <rect x={x} y={y} width="92" height="64" rx="3" fill={dashed ? 'none' : PAPER} strokeDasharray={dashed ? '6 6' : undefined} />
    {!dashed && <path d={`M${x} ${y + 23}H${x + 92}M${x + 12} ${y + 37}H${x + 62}M${x + 12} ${y + 50}H${x + 48}`} />}
  </>
)

const Gateway: React.FC<{ x: number; y: number }> = ({ x, y }) => <path d={`M${x - 17} ${y}L${x} ${y - 17}L${x + 17} ${y}L${x} ${y + 17}Z`} fill={PAPER} />

const Task: React.FC<{ x: number; y: number; dashed?: boolean }> = ({ x, y, dashed = false }) => (
  <rect x={x} y={y - 20} width="56" height="40" rx="7" fill={dashed ? 'none' : PAPER} strokeDasharray={dashed ? '6 6' : undefined} />
)

const WORD = 'LISTEN'
const ANAGRAM = 'SILENT'
const NUMBERS = [4, 14, 9, 22, 11]

const letterX = (i: number): number => 22 + i * 48
const numberX = (i: number): number => 26 + i * 55

// Each figure shows what the student works on, never the solution of the exercise.
const FIGURES: Record<FigureName, React.ReactNode> = {
  // Two words with the same letters.
  nora: (
    <>
      {[...WORD].map((letter, i) => (
        <Line key={letter} d={`M${letterX(i) + 19} 46L${letterX(ANAGRAM.indexOf(letter)) + 19} 134`} />
      ))}
      {[...WORD].map((letter, i) => (
        <Cell key={letter} x={letterX(i)} y={8}>
          {letter}
        </Cell>
      ))}
      {[...ANAGRAM].map((letter, i) => (
        <Cell key={letter} x={letterX(i)} y={134}>
          {letter}
        </Cell>
      ))}
    </>
  ),
  // A class diagram with a class still to be found.
  sara: (
    <>
      <Line d="M110 40H210" />
      <Line d="M64 72V140H114" />
      <Line d="M256 72V140H206" />
      <ClassBox x={18} y={8} />
      <ClassBox x={210} y={8} />
      <ClassBox x={114} y={108} dashed />
      <Label x={120} y={32} size={15}>
        1
      </Label>
      <Label x={200} y={35} size={18}>
        *
      </Label>
      <Label x={160} y={147} size={22}>
        ?
      </Label>
    </>
  ),
  // One pass over a list: some numbers go on, doubled.
  edgar: (
    <>
      <Line d="M290 62C312 62 312 18 290 18H34C14 18 12 36 12 54" />
      <path d="M5 46L12 55L19 46" />
      <Line d={`M${numberX(1) + 22} 81V134`} />
      <Line d={`M${numberX(3) + 22} 81V134`} />
      {NUMBERS.map((n, i) => (
        <Cell key={n} x={numberX(i)} y={43} w={44}>
          {n}
        </Cell>
      ))}
      <Cell x={numberX(1)} y={134} w={44}>
        28
      </Cell>
      <Cell x={numberX(3)} y={134} w={44}>
        44
      </Cell>
    </>
  ),
  // Yes-or-no questions that narrow the word down.
  timmy: (
    <>
      <path d="M160 20L84 82M84 82L46 148M84 82L122 148M236 82L274 148" />
      <Line d="M160 20L236 82L198 148" strokeWidth="6" />
      {[
        [84, 82],
        [46, 148],
        [122, 148],
        [274, 148],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="9" fill={PAPER} />
      ))}
      <circle cx="160" cy="20" r="10" fill={INK} />
      <circle cx="236" cy="82" r="10" fill={INK} />
      <circle cx="198" cy="148" r="22" fill={PAPER} />
      <Label x={198} y={156} size={23}>
        ?
      </Label>
      <Label x={104} y={44} size={16}>
        no
      </Label>
      <Label x={219} y={44} size={16}>
        yes
      </Label>
    </>
  ),
  // The counterexample: something legal that is not just.
  socrates: (
    <>
      <path d="M118 14A76 76 0 1 0 118 166A76 76 0 1 0 118 14ZM202 14A76 76 0 1 0 202 166A76 76 0 1 0 202 14Z" fill={PAPER} />
      <Label x={84} y={78}>
        legal
      </Label>
      <Label x={238} y={96}>
        just
      </Label>
      <circle cx="84" cy="106" r="7" fill={INK} />
    </>
  ),
  // A process in BPMN with a step still to be found.
  maxine: (
    <>
      <Line d="M30 90H46" />
      <Line d="M102 90H118" />
      <Line d="M135 73V42H164" />
      <Line d="M135 107V138H164" />
      <Line d="M220 42H248V73" />
      <Line d="M220 138H248V107" />
      <Line d="M265 90H284" />
      <path d="M40 85L46 90L40 95M112 85L118 90L112 95M158 37L164 42L158 47M158 133L164 138L158 143M243 67L248 73L253 67M243 113L248 107L253 113M278 85L284 90L278 95" />
      <circle cx="17" cy="90" r="12" fill={PAPER} />
      <Task x={46} y={90} />
      <Gateway x={135} y={90} />
      <Task x={164} y={42} />
      <Task x={164} y={138} dashed />
      <Gateway x={248} y={90} />
      <circle cx="298" cy="90" r="12" fill={PAPER} strokeWidth="6" />
      <Label x={192} y={145} size={20}>
        ?
      </Label>
    </>
  ),
}

const Figure: React.FC<{ name: FigureName; className?: string }> = ({ name, className }) => (
  <svg
    className={clsx(styles.figure, className)}
    viewBox="0 0 320 180"
    fill="none"
    stroke={INK}
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true">
    {FIGURES[name]}
  </svg>
)

export default Figure
