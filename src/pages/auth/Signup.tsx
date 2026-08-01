import React, { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { registerUser } from '../../data/auth'

export default function Signup() {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const [mode, setMode] = useState<'phone' | 'email'>('phone')
  const [name, setName] = useState('')
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const isRtl = useMemo(() => i18n.language.startsWith('fa'), [i18n.language])

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setMessage('')

    const user = registerUser({
      name,
      ...(mode === 'email' ? { email: identifier } : { phone: identifier }),
      password
    })

    if (!user) {
      if (!name.trim() || !password.trim() || !identifier.trim()) {
        setError(t('pages.signup.errorFields'))
      } else if (password.trim().length < 8) {
        setError(t('pages.signup.errorPassword'))
      } else if (mode === 'email') {
        setError(t('pages.signup.errorEmail'))
      } else {
        setError(t('pages.signup.errorPhone'))
      }
      return
    }

    setMessage(t('pages.signup.success'))
    navigate('/login')
  }

  return (
    <div className="auth-shell" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="auth-card">
        <div className="auth-hero">
          <span className="auth-badge">{t('pages.signup.badge')}</span>
          <h2>{t('pages.signup.title')}</h2>
          <p>{t('pages.signup.subtitle')}</p>
        </div>

        <div className="auth-methods" role="tablist" aria-label={t('pages.signup.methodsLabel')}>
          <button type="button" className={`auth-method ${mode === 'phone' ? 'active' : ''}`} onClick={() => setMode('phone')}>
            {t('pages.signup.phoneMethod')}
          </button>
          <button type="button" className={`auth-method ${mode === 'email' ? 'active' : ''}`} onClick={() => setMode('email')}>
            {t('pages.signup.emailMethod')}
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-form-row">
            <label>{t('pages.signup.fullName')}</label>
            <input name="name" value={name} onChange={(event) => setName(event.target.value)} placeholder={t('pages.signup.namePlaceholder')} required />
          </div>

          <div className="auth-form-row">
            <label>{mode === 'email' ? t('pages.signup.email') : t('pages.signup.phoneLabel')}</label>
            <input
              name="identifier"
              type={mode === 'email' ? 'email' : 'tel'}
              value={identifier}
              onChange={(event) => setIdentifier(event.target.value)}
              placeholder={mode === 'email' ? t('pages.signup.emailPlaceholder') : t('pages.signup.phonePlaceholder')}
              required
            />
          </div>

          <div className="auth-form-row">
            <label>{t('pages.signup.password')}</label>
            <input type="password" name="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder={t('pages.signup.passwordPlaceholder')} required />
          </div>

          <button className="auth-submit" type="submit">{t('pages.signup.submit')}</button>

          <button className="auth-social" type="button">
            <span>G</span>
            {t('pages.signup.googleButton')}
          </button>

          {message ? <p className="auth-success">{message}</p> : null}
          {error ? <p className="auth-error">{error}</p> : null}

          <p className="auth-footer">
            {t('pages.signup.haveAccount')}{' '}
            <Link to="/login">{t('pages.signup.loginLink')}</Link>
          </p>
        </form>
      </div>
    </div>
  )
}
