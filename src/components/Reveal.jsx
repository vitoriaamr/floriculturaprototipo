import { useEffect, useRef, useState } from 'react'

export default function Reveal({ as: Tag = 'div', className, ...props }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => setVisible(e.isIntersecting))
      },
      { threshold: 0.01, rootMargin: '0px 0px -6% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const classes = ['reveal', className, visible && 'is-visible'].filter(Boolean).join(' ')

  return <Tag ref={ref} className={classes} {...props} />
}
