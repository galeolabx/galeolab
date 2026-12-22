import React, { useEffect, useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import Navbar, { NAV_LINKS } from './Navbar'
import Footer from './Footer'
import styles from '../../styles/BaseLayout.module.css'

const paths = NAV_LINKS.map(link => '/' + link.id)
const duration = 950

function atEdge(direction) {
  return direction < 0
    ? window.scrollY <= 1
    : window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
}

function BaseLayout() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const pending = useRef(null)
  const moving = useRef(false)
  const page = useRef(null)

  useLayoutEffect(() => {
    const change = pending.current
    const reverse = change?.path === pathname && change.direction < 0
    window.scrollTo({ top: reverse ? document.documentElement.scrollHeight : 0, behavior: 'instant' })
    // Capture the incoming viewport only after React has positioned the page.
    pending.current = null
    change?.resolve()
  }, [pathname])

  useEffect(() => {
    const index = paths.indexOf(pathname)
    if (index < 0 && pathname !== '/') return

    function destination(direction) {
      return atEdge(direction) && paths[index + direction]
    }

    function swipe(direction) {
      const path = destination(direction)
      if (!path || moving.current) return
      moving.current = true
      const enter = direction * 100 + 'vw'
      const root = document.documentElement
      const finish = () => {
        // Recheck after the incoming page's fonts have changed its height.
        if (direction < 0 && window.location.pathname === path) {
          window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' })
        }
        moving.current = false
        root.style.removeProperty('--page-entry')
        root.style.removeProperty('--page-duration')
      }
      const change = () => new Promise(resolve => {
        pending.current = { path, direction, resolve }
        navigate(path)
      })

      if (!document.startViewTransition) {
        change().then(() => page.current?.animate(
          [{ transform: 'translateX(' + enter + ')' }, { transform: 'none' }],
          { duration, easing: 'ease-in-out' }
        ).finished).then(finish, finish)
        return
      }
      root.style.setProperty('--page-entry', enter)
      root.style.setProperty('--page-duration', duration + 'ms')
      document.startViewTransition(change).finished.then(finish, finish)
    }

    function ignore(event) {
      return event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey ||
        event.altKey || window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        event.target.closest('input, textarea, select, [contenteditable], [role="dialog"]') ||
        document.querySelector('[aria-controls="mobile-navigation"][aria-expanded="true"]')
    }

    let total = 0
    let last = 0
    function wheel(event) {
      if (ignore(event) || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return
      const direction = Math.sign(event.deltaY)
      if (moving.current) {
        event.preventDefault()
        return
      }
      // The gesture that reaches the edge still belongs to the current page.
      if (!destination(direction)) {
        total = 0
        return
      }
      const now = performance.now()
      if (now - last > 180 || Math.sign(total) !== direction) total = 0
      last = now
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1
      total += event.deltaY * unit
      if (Math.abs(total) >= 60) {
        event.preventDefault()
        total = 0
        swipe(direction)
      }
    }

    let start
    function touchStart(event) {
      start = null
      if (moving.current || ignore(event) || event.touches.length !== 1) return
      const { clientX, clientY } = event.touches[0]
      start = { clientX, clientY, up: atEdge(-1), down: atEdge(1) }
    }
    function touchEnd(event) {
      if (!start || event.touches.length) return
      const { clientX, clientY } = event.changedTouches[0]
      const dy = start.clientY - clientY
      if (Math.abs(dy) > Math.max(72, Math.abs(start.clientX - clientX)) &&
          (dy > 0 ? start.down : start.up)) swipe(Math.sign(dy))
      start = null
    }

    window.addEventListener('wheel', wheel, { passive: false })
    window.addEventListener('touchstart', touchStart, { passive: true })
    window.addEventListener('touchend', touchEnd, { passive: true })
    return () => {
      window.removeEventListener('wheel', wheel)
      window.removeEventListener('touchstart', touchStart)
      window.removeEventListener('touchend', touchEnd)
    }
  }, [navigate, pathname])

  return (
    <div className={styles.layout}>
      <Navbar />
      <div ref={page} className={styles.page}>
        <main className={styles.main}>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default BaseLayout
