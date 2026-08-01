import React from 'react'
import { useTranslation } from 'react-i18next'

export default function NotFound(){
  const { t } = useTranslation()

  return (
    <div style={{padding:'40px 6%',textAlign:'center',color:'#e2e8f0'}}>
      <h2>{t('pages.notFound.title')}</h2>
      <p>{t('pages.notFound.description')}</p>
    </div>
  )
}
