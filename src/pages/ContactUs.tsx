import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'

const brandName = 'سوشیال ایران'
const phone = '09150749688'
const telegram = '@dey1065'
const email = 'support@pishyan.ir'
const heroImage = '/4550224.jpg'

export default function ContactUs() {
  const { t } = useTranslation()
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="contact-us">
      <div className="contact-us-hero">
        <div className="contact-us-hero-text">
          <h2>{t('pages.contact.title')}</h2>
        </div>
        <div className="contact-us-hero-image">
          <img src={heroImage} alt={t('pages.contact.heroAlt', { brandName })} />
        </div>
      </div>

      <div className="contact-us-grid">
        <div className="contact-us-left">
          <div className="contact-us-card">
            <h3>{t('pages.contact.contactWithBrand', { brandName })}</h3>
            <p>{t('pages.contact.contactDescription')}</p>

            <div className="contact-us-list">
              <div className="contact-us-item">
                <span className="contact-us-item-label">{t('pages.contact.phoneLabel')}</span>
                <a className="contact-us-item-link" href={`tel:${phone}`}>
                  {phone}
                </a>
              </div>
              <div className="contact-us-item">
                <span className="contact-us-item-label">{t('pages.contact.telegramLabel')}</span>
                <a
                  className="contact-us-item-link"
                  href={`https://t.me/${telegram.replace('@', '')}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {telegram}
                </a>
              </div>
              <div className="contact-us-item">
                <span className="contact-us-item-label">{t('pages.contact.emailLabel')}</span>
                <a className="contact-us-item-link" href={`mailto:${email}`}>
                  {email}
                </a>
              </div>
            </div>
          </div>

          <div className="contact-us-card">
            <h4>{t('pages.contact.quickMessageTitle')}</h4>
            <p>{t('pages.contact.quickMessageDescription')}</p>

            <div className="contact-us-actions">
              <a className="contact-us-button primary" href={`mailto:${email}`}>
                {t('pages.contact.sendEmail')}
              </a>
              <a
                className="contact-us-button secondary"
                href={`https://t.me/${telegram.replace('@', '')}`}
                target="_blank"
                rel="noreferrer"
              >
                {t('pages.contact.sendTelegram')}
              </a>
            </div>
          </div>
        </div>

        <div className="contact-us-panel">
          <h3>{t('pages.contact.formTitle')}</h3>
          <form className="contact-us-form" onSubmit={handleSubmit}>
            <label htmlFor="full-name">{t('pages.contact.fullName')}</label>
            <input id="full-name" name="fullName" />

            <label htmlFor="email">{t('pages.contact.emailLabel')}</label>
            <input id="email" name="email" type="email" />

            <label htmlFor="phone">{t('pages.contact.phone')}</label>
            <input id="phone" name="phone" />

            <label htmlFor="message">{t('pages.contact.message')}</label>
            <textarea id="message" name="message" rows={5} />

            <button type="submit">{t('pages.contact.sendMessage')}</button>
          </form>

          {submitted && <p className="contact-us-success">{t('pages.contact.successMessage')}</p>}
        </div>
      </div>
    </main>
  )
}
