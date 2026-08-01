import React from 'react'

export default function VIPDashboard(){
  return (
    <div style={{padding:'24px 6%'}}>
      <h2>داشبورد VIP</h2>
      <div className="glass-card" style={{padding:18,marginTop:12}}>
        <h3>مزایای ویژه</h3>
        <ul style={{lineHeight:1.8}}>
          <li>سفارش‌های اولویت‌دار</li>
          <li>تخفیف اختصاصی و کوپن‌های ویژه</li>
          <li>مدیر حساب اختصاصی</li>
          <li>گزارش عملکرد پریمیوم</li>
        </ul>
      </div>
      <div className="glass-card" style={{padding:18,marginTop:12}}>
        <h3>وضعیت کنونی</h3>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:12,marginTop:12}}>
          <div style={{padding:14,background:'rgba(255,255,255,.05)',borderRadius:16}}>تاریخ فعال‌سازی: ۱۴۰۵/۱۲/۰۲</div>
          <div style={{padding:14,background:'rgba(255,255,255,.05)',borderRadius:16}}>دسترسی به پشتیبانی ۲۴ ساعته</div>
          <div style={{padding:14,background:'rgba(255,255,255,.05)',borderRadius:16}}>سفارش‌های اولویت‌دار فعال</div>
        </div>
      </div>
    </div>
  )
}
