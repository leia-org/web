const round = (n: number): number => Math.round(n * 10) / 10

// Archimedean spiral as an SVG path, from the rim to the centre.
export function spiralPath(cx: number, cy: number, r: number, turns = 2, start = 0, clockwise = true): string {
  const steps = Math.ceil(turns * 14)
  const dir = clockwise ? 1 : -1
  const points = Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps
    const angle = start + dir * t * turns * Math.PI * 2
    const radius = r * (1 - t * 0.94)
    return [cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius]
  })

  let d = `M${round(points[0][0])} ${round(points[0][1])}`
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i]
    const [nx, ny] = points[i + 1]
    d += `Q${round(x)} ${round(y)} ${round((x + nx) / 2)} ${round((y + ny) / 2)}`
  }
  return d
}
