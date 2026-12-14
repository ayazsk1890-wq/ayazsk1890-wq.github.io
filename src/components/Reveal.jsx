import { useEffect, useRef, useState } from 'react'

/**
 * Fades content in as it enters the viewport.
 * `delay` is in milliseconds and staggers sibling reveals.
 *
 * A lightweight scroll/resize fallback runs alongside the IntersectionObserver
 * so content can never stay invisible if the observer misses a very fast
 * scroll or an anchor jump.
 */
export default function Reveal({
  as: Tag = 'div',
  className = '',
  delay = 0,
  children,
  ...rest
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    let revealed = false
    let frame = 0
    let observer

    const reveal = () => {
      if (revealed) return
      revealed = true
      setVisible(true)
      observer?.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }

    const checkPosition = () => {
      frame = 0
      if (revealed) return
      const rect = node.getBoundingClientRect()
      const viewport = window.innerHeight || document.documentElement.clientHeight
      if (rect.top < viewport * 0.96 && rect.bottom > 0) reveal()
    }

    const onScroll = () => {
      if (revealed || frame) return
      frame = requestAnimationFrame(checkPosition)
    }

    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) reveal()
      },
      { threshold: 0.05, rootMargin: '0px 0px -4% 0px' },
    )

    observer.observe(node)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    checkPosition()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal${visible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
      style={{ '--reveal-delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
