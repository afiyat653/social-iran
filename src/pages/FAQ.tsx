import React from 'react'

const faqs = [
  { q: 'چگونه سفارش بدهم؟', a: 'با رفتن به صفحه خدمات، سرویس مورد نظر خود را انتخاب کنید و فرایند سفارش را تکمیل نمایید.' },
  { q: 'چگونه کیف پول شارژ کنم؟', a: 'در صفحه کیف پول مقدار شارژ را وارد کرده و روش پرداخت را انتخاب نمایید.' },
  { q: 'VIP چیست؟', a: 'VIP شامل پشتیبانی اولویت‌دار، تخفیف‌های اختصاصی و گزارش‌های ویژه است.' },
  { q: 'زمان تحویل سفارش چقدر است؟', a: 'بسته به نوع سرویس، معمولاً بین 1 تا 24 ساعت کاری زمان می‌برد.' }
]

export default function FAQ(){
  return (
    <div style={{padding:'40px 6%'}}>
      <h2>سوالات متداول</h2>
      <p style={{color:'var(--muted)',marginTop:8,maxWidth:720}}>پاسخ به رایج‌ترین سوال‌های کاربران درباره سفارش، پرداخت و پشتیبانی.</p>
      <div style={{display:'grid',gap:12,marginTop:18}}>
        {faqs.map((item) => (
          <div key={item.q} className="glass-card" style={{padding:18}}>
            <h3>{item.q}</h3>
            <p style={{color:'var(--muted)',marginTop:8}}>{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
