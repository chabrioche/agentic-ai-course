// The mountains of the course, as numbers: how light and how far each cell of the picture is.

// Mountains seen from above the ground, like the "loss landscape" that training moves through.
// `detail` goes from 1 (smooth dunes) to 4 (sharp rocks), and `steps` cuts the slopes into terraces.
export function landscape(columns, rows, { seed, horizon = 0.5, detail = 4, steps = 0, sun }) {
  const hash = (x, z) => {
    const value = Math.sin(x * 127.1 + z * 311.7 + seed * 74.7) * 43758.5453
    return value - Math.floor(value)
  }
  const noise = (x, z) => {
    const [ix, iz] = [Math.floor(x), Math.floor(z)]
    const ease = (t) => t * t * (3 - 2 * t)
    const [u, v] = [ease(x - ix), ease(z - iz)]
    const near = hash(ix, iz) * (1 - u) + hash(ix + 1, iz) * u
    const far = hash(ix, iz + 1) * (1 - u) + hash(ix + 1, iz + 1) * u
    return near * (1 - v) + far * v
  }
  const height = (x, z) => {
    let total = 0
    for (let octave = 0, size = 1; octave < detail; octave++, size *= 0.42) {
      const n = noise(x / (3.2 * size), z / (3.2 * size))
      total += (1 - Math.abs(2 * n - 1)) ** 1.4 * size
    }
    if (steps) {
      const level = total * steps
      const slope = Math.max(0, (level % 1) - 0.7) / 0.3
      total = (Math.floor(level) + slope) / steps
    }
    // Flat ground in front, high mountains behind it.
    return total * Math.min(3.4, 0.25 + z * 0.24)
  }

  const light = new Float32Array(columns * rows).fill(1)
  const distance = new Float32Array(columns * rows).fill(-1) // -1 is the sky
  if (sun) {
    for (let i = 0; i < light.length; i++) {
      const x = ((i % columns) - sun.x * columns) / sun.radius
      const y = (Math.floor(i / columns) - sun.y * rows) / sun.radius
      if (Math.hypot(x, y) > 1) continue
      light[i] = 0.98 - Math.max(0, y + 0.2) * 0.45
      distance[i] = 1
    }
  }
  const camera = 1.9
  for (let column = 0; column < columns; column++) {
    let top = rows
    for (let z = 1.1; z < 17 && top > 0; z += 0.01 + z * 0.002) {
      const x = ((column - columns / 2) / rows) * z * 0.7
      const y = height(x, z)
      const row = Math.max(0, Math.round(rows * (horizon + (camera - y) / z / 0.7)))
      if (row >= top) continue
      const step = 0.02 * z
      const slopeX = (height(x + step, z) - y) / step
      const slopeZ = (height(x, z + step) - y) / step
      const shade = 0.42 + (slopeX * 0.8 - slopeZ * 0.12) / Math.hypot(1, slopeX, slopeZ)
      const haze = Math.min(1, z / 17) ** 1.3 * 0.8
      const value = Math.min(1, Math.max(0, shade)) * (1 - haze) + haze
      for (let r = row; r < top; r++) {
        light[r * columns + column] = value
        distance[r * columns + column] = Math.min(1, Math.log(z / 1.8) / Math.log(17 / 1.8))
      }
      top = row
    }
  }
  return { light: [...light], distance: [...distance] }
}

// The part of a landscape that starts just above its highest mountain.
export function skyline(columns, height, rows, view) {
  const { light, distance } = landscape(columns, height, { horizon: 0.76, ...view })
  const top = Math.max(0, Math.floor(distance.findIndex((value) => value !== -1) / columns) - 1)
  const crop = (list) => list.slice(top * columns, (top + rows) * columns)
  return { light: crop(light), distance: crop(distance) }
}
