import React from 'react'

const guides = [
  { title: 'چگونه ثبت‌نام کنم؟', description: 'گام‌به‌گام ایجاد حساب و ورود به پنل کاربری.' },
  { title: 'چگونه کیف پول شارژ کنم؟', description: 'راهنمای شارژ امن و انتخاب روش پرداخت.' },
  { title: 'چگونه سفارش ثبت کنم؟', description: 'ثبت سریع سفارش و انتخاب سرویس مناسب برای کسب‌وکار.' }
]

export default function Tutorials(){
  return (
    <div style={{padding:'40px 6%'}}>
      <h2>آموزش‌ها</h2>
      <div style={{display:'grid',gap:16,marginTop:18}}>
        {guides.map((item) => (
          <div key={item.title} className="glass-card" style={{padding:18}}>
            <h3>{item.title}</h3>
            <button className="btn" style={{marginTop:12}}>مشاهده</button>
          </div>
        ))}
      </div>
    </div>
  )
}
