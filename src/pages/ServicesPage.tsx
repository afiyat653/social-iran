import React from 'react'
import { useTranslation } from 'react-i18next'

export default function ServicesPage(){
  const { t } = useTranslation()

  return (
    <section style={{padding:'40px 6%'}}>
      <div style={{maxWidth:760,margin:'0 auto',color:'#e2e8f0'}}>
        <h2>{t('pages.services.title')}</h2>
        <p>{t('pages.services.description')}</p>
      </div>
    </section>
  )
}
