import React from 'react'
import { useTranslation } from 'react-i18next'

export default function Contact() {
  const { t } = useTranslation()

  return (
    <section style={{ padding: '40px 6%', color: '#e2e8f0' }}>
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        <h2>{t('pages.contact.title')}</h2>
        <p>{t('pages.contact.description')}</p>
      </div>
    </section>
  )
}
