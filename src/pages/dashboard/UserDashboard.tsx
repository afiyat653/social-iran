import React from 'react'
import { Link } from 'react-router-dom'

export default function UserDashboard(){
  return (
    <div style={{display:'flex',gap:20,padding:'24px 6%'}}>
      <aside style={{width:260}} className="glass-card">
        <h3>داشبورد من</h3>
        <nav style={{display:'flex',flexDirection:'column',gap:8,marginTop:12}}>
          <Link to="/dashboard">داشبورد</Link>
          <Link to="/dashboard/orders">سفارشات</Link>
          <Link to="/dashboard/wallet">کیف پول</Link>
          <Link to="/dashboard/vip">VIP</Link>
          <Link to="/dashboard/settings">تنظیمات</Link>
          <Link to="/dashboard/support">پشتیبانی</Link>
        </nav>
      </aside>
      <section style={{flex:1}}>
        <div className="glass-card">
          <h2>خوش آمدید</h2>
          <p>خلاصه حساب و آمار سریع</p>
          <div style={{display:'grid',gridTemplateColumns:'repeat(4,minmax(0,1fr))',gap:12,marginTop:12}}>
            <div className="glass-card" style={{padding:18}}>
              <p style={{color:'#B5B5B5'}}>سفارش‌ها</p>
              <strong>123</strong>
            </div>
            <div className="glass-card" style={{padding:18}}>
              <p style={{color:'#B5B5B5'}}>تکمیل‌شده</p>
              <strong>100</strong>
            </div>
            <div className="glass-card" style={{padding:18}}>
              <p style={{color:'#B5B5B5'}}>VIP</p>
              <strong>2</strong>
            </div>
            <div className="glass-card" style={{padding:18}}>
              <p style={{color:'#B5B5B5'}}>موجودی</p>
              <strong>$120</strong>
            </div>
          </div>
        </div>
        <div style={{marginTop:16,display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:16}}>
          <div className="glass-card" style={{padding:18}}>
            <h3>آخرین سفارش</h3>
            <p style={{color:'#B5B5B5'}}>سفارش #IR-2001 در حال اجرا است و به زودی تکمیل می‌شود.</p>
          </div>
          <div className="glass-card" style={{padding:18}}>
            <h3>کیف پول</h3>
            <p style={{color:'#B5B5B5'}}>موجودی فعلی: $120</p>
            <button className="btn" style={{marginTop:12}}>شارژ سریع</button>
          </div>
        </div>
      </section>
    </div>
  )
}
