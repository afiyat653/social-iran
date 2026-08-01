import React, { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { getCurrentUser, isAuthenticated, logoutUser } from '../data/auth'

const routeMap = [
  { path: '/', keywords: ['home', 'خانه', 'main', 'صفحه اصلی', 'صفحه'] },
  { path: '/services', keywords: ['services', 'خدمات', 'service', 'سوشیال'] },
  { path: '/blog', keywords: ['blog', 'بلاگ', 'article', 'مقاله', 'news'] },
  { path: '/docs', keywords: ['docs', 'documentation', 'مستندات', 'api', 'document', 'راهنما'] },
  { path: '/contact', keywords: ['contact', 'تماس', 'ارتباط', 'contact us'] },
  { path: '/about', keywords: ['about', 'درباره', 'about us'] },
  { path: '/terms', keywords: ['terms', 'قوانین', 'rules', 'مقررات', 'conditions'] },
  { path: '/login', keywords: ['login', 'ورود', 'signin'] },
  { path: '/signup', keywords: ['signup', 'register', 'ثبت نام', 'عضویت'] }
]

export default function Header() {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const [hovered, setHovered] = useState(false)
  const [contactMenuOpen, setContactMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const searchInputRef = useRef<HTMLInputElement | null>(null)
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark'
    return window.localStorage.getItem('socialiran-theme') === 'light' ? 'light' : 'dark'
  })
  const [authState, setAuthState] = useState(() => isAuthenticated())
  const [currentUser, setCurrentUser] = useState(() => getCurrentUser())
  const closeTimeoutRef = useRef<number | null>(null)
  const currentLang = i18n.language.startsWith('en') ? 'en' : 'fa'
  const label = currentLang === 'fa' ? t('header.language.current.fa') : t('header.language.current.en')
  const hoverText = currentLang === 'fa' ? t('header.language.tooltip.en') : t('header.language.tooltip.fa')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.style.colorScheme = theme
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('socialiran-theme', theme)
    }
  }, [theme])

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus()
    }
  }, [searchOpen])

  const toggleLanguage = () => {
    if (currentLang === 'fa') {
      i18n.changeLanguage('en-UK')
    } else {
      i18n.changeLanguage('fa')
    }
  }

  const clearCloseTimer = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
  }

  const openContactMenu = () => {
    clearCloseTimer()
    setContactMenuOpen(true)
  }

  const closeContactMenu = () => {
    clearCloseTimer()
    closeTimeoutRef.current = window.setTimeout(() => {
      setContactMenuOpen(false)
    }, 160)
  }

  const handleSearch = (value = searchValue.trim()) => {
    const normalized = value.toLowerCase().replace(/\s+/g, ' ')
    const match = routeMap.find((item) => item.keywords.some((keyword) => normalized.includes(keyword.toLowerCase())))

    if (match) {
      navigate(match.path)
    } else if (value) {
      navigate('/services')
    }

    setSearchValue('')
    setSearchOpen(false)
  }

  const toggleSearch = () => {
    setSearchOpen((current) => !current)
    setSearchValue('')
  }

  const handleSearchKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSearch()
    }

    if (event.key === 'Escape') {
      setSearchOpen(false)
      setSearchValue('')
    }
  }

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }

  const handleLogout = () => {
    logoutUser()
    setAuthState(false)
    setCurrentUser(null)
    navigate('/')
  }

  useEffect(() => {
    setAuthState(isAuthenticated())
    setCurrentUser(getCurrentUser())
  }, [])

  return (
    <header className="header-shell">
      <div className="top-bar">
        <div className="top-actions">
          <button
            className="btn btn-ghost small language-button"
            type="button"
            onClick={toggleLanguage}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            {label}
            {hovered && <span className="language-tooltip">{hoverText}</span>}
          </button>
          <div
            className={`contact-dropdown ${contactMenuOpen ? 'open' : ''}`}
            tabIndex={0}
            onMouseEnter={openContactMenu}
            onMouseLeave={closeContactMenu}
            onFocus={openContactMenu}
            onBlur={closeContactMenu}
          >
            <Link to="/contact" className="top-link">
              {t('header.topContact')}
            </Link>
            <div
              className="contact-dropdown-menu"
              onMouseEnter={openContactMenu}
              onMouseLeave={closeContactMenu}
            >
              <Link to="/about">{t('header.contactDropdown.about')}</Link>
              <Link to="/contact-us">{t('header.contactDropdown.contactUs')}</Link>
              <Link to="/terms">{t('header.contactDropdown.terms')}</Link>
            </div>
          </div>
        </div>

      </div>

      <div className="header-main">
        <div className="logo">
          <span className="logo-mark">S</span>
          {/* show image if available, otherwise fallback to text */}
          <img
            src="/Images/logo.png"
            alt="Social Iran"
            className="logo-img"
            onError={(e) => {
              const img = e.currentTarget
              img.style.display = 'none'
              const parent = img.parentElement
              if (parent) {
                const fallback = document.createElement('span')
                fallback.className = 'logo-text'
                fallback.textContent = 'SOCIALIRAN'
                parent.appendChild(fallback)
              }
            }}
          />
        </div>

        <nav className="nav-links">
          <Link to="/">{t('header.nav.home')}</Link>
          <Link to="/services">{t('header.nav.services')}</Link>
          <Link to="/services">{t('header.nav.freeServices')}</Link>
          <Link to="/blog">{t('header.nav.blog')}</Link>
        </nav>

        <div className="nav-actions">
          <div className={`search-group ${searchOpen ? 'open' : ''}`}>
            <button className="icon-button" type="button" aria-label="Search" onClick={toggleSearch}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10.5 18C14.6421 18 18 14.6421 18 10.5C18 6.35786 14.6421 3 10.5 3C6.35786 3 3 6.35786 3 10.5C3 14.6421 6.35786 18 10.5 18Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M20.5 20.5L17 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <div className={`search-panel ${searchOpen ? 'open' : ''}`}>
              <input
                ref={searchInputRef}
                type="text"
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                onKeyDown={handleSearchKeyDown}
                placeholder={`${t('header.searchPlaceholder')} / Search`}
                aria-label={t('header.searchPlaceholder')}
              />
              <button className="icon-button search-submit" type="button" aria-label="Run" onClick={() => handleSearch()}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10.5 18C14.6421 18 18 14.6421 18 10.5C18 6.35786 14.6421 3 10.5 3C6.35786 3 3 6.35786 3 10.5C3 14.6421 6.35786 18 10.5 18Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M20.5 20.5L17 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
          <button className="icon-button theme-toggle" type="button" aria-label={theme === 'dark' ? 'Toggle dark mode' : 'Toggle light mode'} onClick={toggleTheme}>
            {theme === 'dark' ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 3V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                <path d="M12 19V21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                <path d="M4.22 4.22L5.64 5.64" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                <path d="M18.36 18.36L19.78 19.78" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                <path d="M3 12H5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                <path d="M19 12H21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                <path d="M4.22 19.78L5.64 18.36" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                <path d="M18.36 5.64L19.78 4.22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8"/>
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 12.79A9 9 0 1 1 11.21 3A7 7 0 0 0 21 12.79Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>
          {authState && currentUser ? (
            <button className="btn btn-outline" type="button" onClick={handleLogout}>
              {t('header.logout')}
            </button>
          ) : (
            <Link className="btn btn-outline" to="/login">
              {t('header.loginSignup')}
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
