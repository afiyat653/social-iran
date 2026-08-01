import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Footer(){
  const { t } = useTranslation()
  const socialLinks = [
    { label: t('footer.social.instagram'), url: 'https://instagram.com/socialiran' },
    { label: t('footer.social.telegram'), url: 'https://t.me/socialiran' },
    { label: t('footer.social.linkedin'), url: 'https://linkedin.com/company/socialiran' }
  ]

  return (
    <footer style={{padding:'40px 24px',color:'#B5B5B5',display:'grid',gap:14}}>
      <div style={{display:'flex',justifyContent:'space-between',flexWrap:'wrap',gap:12}}>
        <div>
          <div style={{fontWeight:700}}>{t('footer.brand')}</div>
          <div style={{marginTop:8}}>{t('footer.tagline')}</div>
        </div>
        <div style={{display:'flex',gap:14,flexWrap:'wrap'}}>
          <Link to="/services">{t('footer.links.services')}</Link>
          <Link to="/pricing">{t('footer.links.pricing')}</Link>
          <Link to="/vip">{t('footer.links.vip')}</Link>
          <Link to="/payments">{t('footer.links.payments')}</Link>
          <Link to="/referral">{t('footer.links.referral')}</Link>
          <Link to="/docs">{t('footer.links.docs')}</Link>
          <Link to="/contact">{t('footer.links.contact')}</Link>
        </div>
      </div>
      <div style={{display:'flex',gap:12,flexWrap:'wrap',marginTop:8}}>
        {socialLinks.map((item) => (
          <a key={item.label} href={item.url} target="_blank" rel="noreferrer" style={{color:'#8bd3ff',textDecoration:'none'}}>{item.label}</a>
        ))}
      </div>
      <div style={{borderTop:'1px solid rgba(255,255,255,.08)',paddingTop:18,textAlign:'center'}}>{t('footer.copyright')}</div>
    </footer>
  )
}
