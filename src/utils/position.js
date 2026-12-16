const STEP = 1000

// prev = posisi kartu di atas, next = posisi kartu di bawah (boleh undefined)
export function calcPosition(prev, next) {
  if (prev == null && next == null) return STEP
  if (prev == null) return next / 2
  if (next == null) return prev + STEP
  return (prev + next) / 2
}
