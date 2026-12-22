import HiringLink from '../HiringLink'
import React, { useState, useEffect, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTheme } from '../../context/ThemeContext'
import { useAuth } from '../../context/AuthContext'
import styles from '../../styles/Navbar.module.css'

const NAV_LINKS = [
  { label: 'Platform', id: 'platform' },
  { label: 'Solutions', id: 'solutions' },
  { label: 'Research', id: 'research' },
  { label: 'Company', id: 'company' },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const { theme, toggleTheme } = useTheme()
  const { user, logout } = useAuth()
  const [logoutError, setLogoutError] = useState('')
  const handleLogout = async () => {
    setLogoutError('')
    try { await logout() }
    catch { setLogoutError('Sign out failed. Please retry before leaving this device.') }
  }

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 40)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      {logoutError && <p role="alert">{logoutError}</p>}
      <div className={styles.inner}>
        <Link to="/" className={styles.logo} aria-label="GaleoLab home">
          <img className={styles.logoImage} src={theme === "dark" ? "/galeolab-dark.svg" : "/galeolab-light.svg"} alt="GaleoLab" />
        </Link>

        <ul className={styles.navLinks}>
          {NAV_LINKS.map(link => (
            <li key={link.id}>
              <Link
                to={"/"+link.id} aria-current={location.pathname==="/"+link.id?"page":undefined} onClick={()=>setMenuOpen(false)}
                className={styles.navLink}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          className={styles.themeToggle}
          onClick={toggleTheme}
          aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        >
          {theme === 'light' ? (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5"/>
              <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
              <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
            </svg>
          ) : (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          )}
        </button>

        <div className={styles.actionGroup}>
          {user ? (
            <>
              <Link to="/dashboard" className={styles.loginLink}>Account</Link>
              <button type="button" className={styles.logoutLink} onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <Link to="/login" className={styles.loginLink}>Sign in</Link>
          )}
          <HiringLink className={styles.loginLink} />
          <Link to="/early-access" onClick={()=>setMenuOpen(false)} className={styles.hireCta}>
            Join Waitlist
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7v10"/>
            </svg>
          </Link>
        </div>

        <button
          className={`${styles.burger} ${menuOpen ? styles.open : ''}`}
          onClick={() => setMenuOpen(prev => !prev)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span /><span /><span />
        </button>
      </div>

      <div id="mobile-navigation" inert={menuOpen ? undefined : ""} className={`${styles.mobileMenu} ${menuOpen ? styles.mobileOpen : ''}`}>
        {NAV_LINKS.map(link => (
          <Link
            key={link.id}
            to={"/"+link.id} aria-current={location.pathname==="/"+link.id?"page":undefined} onClick={()=>setMenuOpen(false)}
            className={styles.mobileLink}
          >
            {link.label}
          </Link>
        ))}
        {user ? (
          <>
            <Link to="/dashboard" className={styles.mobileUser}>{user.fullName || user.email}</Link>
            <button type="button" className={styles.mobileLogout} onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link to="/login" className={styles.mobileLogin}>Sign in</Link>
        )}
        <div className={styles.mobileActions}>
          <HiringLink className={styles.loginLink} onClick={()=>setMenuOpen(false)} />
          <Link to="/early-access" onClick={()=>setMenuOpen(false)} className={styles.mobileCta}>
            Join Waitlist
          </Link>
        </div>
      </div>

      <div className={styles.navDivider} key={`div-${location.pathname}`} />
    </nav>
  )
}

export default Navbar
