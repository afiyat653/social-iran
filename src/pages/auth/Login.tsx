import React, { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { loginUser } from '../../data/auth'

export default function Login() {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const isRtl = useMemo(() => i18n.language.startsWith('fa'), [i18n.language])

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    const session = loginUser(identifier, password)

    if (!session) {
      setError(t('pages.login.error'))
      return
    }

    navigate('/')
  }

  return (
    <div className="auth-shell" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="auth-card">
        <div className="auth-hero">
          <span className="auth-badge">{t('pages.login.badge')}</span>
          <h2>{t('pages.login.title')}</h2>
          <p>{t('pages.login.subtitle')}</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-form-row">
            <label>{t('pages.login.emailOrPhone')}</label>
            <input
              name="identifier"
              type="text"
              value={identifier}
              onChange={(event) => setIdentifier(event.target.value)}
              placeholder={t('pages.login.identifierPlaceholder')}
              required
            />
          </div>

          <div className="auth-form-row">
            <label>{t('pages.login.password')}</label>
            <input type="password" name="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder={t('pages.login.passwordPlaceholder')} required />
          </div>

          <button className="auth-submit" type="submit">{t('pages.login.login')}</button>

          <button className="auth-social" type="button">
            <span>G</span>
            {t('pages.login.googleButton')}
          </button>

          {error ? <p className="auth-error">{error}</p> : null}

          <p className="auth-footer">
            {t('pages.login.noAccount')}{' '}
            <Link to="/signup">{t('pages.login.signupLink')}</Link>
          </p>
        </form>
      </div>
    </div>
  )
}
