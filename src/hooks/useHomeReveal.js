import { useEffect } from 'react'

// Hien phan tu khi cuon toi bang IntersectionObserver. Them `.in` vao [data-inview]
// giong index_2.html. Theo doi cac timer dang cho de unmount xoa het
// (khong dung vao DOM sau khi unmount).
export function useHomeReveal() {
  useEffect(() => {
    const pending = new Set()
    const els = Array.from(document.querySelectorAll('[data-inview]'))
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'))
      return undefined
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          const el = e.target
          io.unobserve(el)
          const d = Number(el.dataset?.delay || 0)
          const timer = window.setTimeout(() => {
            pending.delete(timer)
            el.classList.add('in')
          }, d)
          pending.add(timer)
        }),
      { threshold: 0.15 },
    )
    els.forEach((el) => io.observe(el))
    return () => {
      pending.forEach((t) => window.clearTimeout(t))
      pending.clear()
      io.disconnect()
    }
  }, [])
}
