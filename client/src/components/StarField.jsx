import { useEffect, useMemo, useRef } from "react"

// Twinkling stars behind every page, shown in dark mode only.
// Three layers (far, middle, near) move at different speeds while scrolling,
// which gives a parallax depth effect. Each layer is two screens tall with its
// stars repeated in the bottom half, so it can loop forever without a visible seam.

const LAYERS = [
  { count: 45, size: [1, 1.5], speed: 0.06 }, // far: many tiny, slow stars
  { count: 25, size: [1.5, 2], speed: 0.14 },
  { count: 12, size: [2, 3], speed: 0.25 },   // near: few bigger, faster stars
]

// small seeded random generator, so the star pattern is the same on every visit
function seededRandom(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function makeStars(layer, random) {
  return Array.from({ length: layer.count }, () => ({
    left: random() * 100,                                         // % of screen width
    top: random() * 50,                                           // % of layer (top half)
    size: layer.size[0] + random() * (layer.size[1] - layer.size[0]),
    duration: 2.5 + random() * 4,                                 // seconds per twinkle
    delay: -random() * 6,                                         // negative: start mid-twinkle
    tint: random() < 0.3,                                         // some stars slightly violet
  }))
}

function StarField() {
  const layerRefs = useRef([])

  const layers = useMemo(() => {
    const random = seededRandom(42)
    return LAYERS.map((layer) => makeStars(layer, random))
  }, [])

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = null

    const update = () => {
      frame = null
      const height = window.innerHeight
      const y = reduceMotion.matches ? 0 : window.scrollY
      layerRefs.current.forEach((el, i) => {
        if (!el) return
        // move up as the page scrolls down, wrapping every screen height
        const offset = (y * LAYERS[i].speed) % height
        el.style.transform = `translate3d(0, ${-offset}px, 0)`
      })
    }

    // at most one update per animation frame, however fast the scroll events arrive
    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="starfield hidden dark:block" aria-hidden="true">
      {layers.map((stars, i) => (
        <div key={i} className="starfield-layer" ref={(el) => (layerRefs.current[i] = el)}>
          {/* each star twice: once in the top half, once 50% lower, for a seamless loop */}
          {[0, 50].flatMap((shift) =>
            stars.map((star, j) => (
              <span
                key={`${shift}-${j}`}
                className={star.tint ? "star star-tint" : "star"}
                style={{
                  left: `${star.left}%`,
                  top: `${star.top + shift}%`,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  animationDuration: `${star.duration}s`,
                  animationDelay: `${star.delay}s`,
                }}
              />
            ))
          )}
        </div>
      ))}
    </div>
  )
}

export default StarField
