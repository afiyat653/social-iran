import React from 'react'
import { useTranslation } from 'react-i18next'

export default function Home(){
  const { t } = useTranslation()

  return (
    <main style={{padding:'40px 6%'}}>
      <div style={{maxWidth:760,margin:'0 auto',color:'#e2e8f0'}}>
        <h2>{t('pages.home.title')}</h2>
        <p>{t('pages.home.description')}</p>
      </div>
    </main>
  )
}
