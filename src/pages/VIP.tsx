import React from 'react'

const plans = [
  { duration: '1 ماه', price: '$79', benefits: ['پشتیبانی اولویت‌دار', 'تخفیف خصوصی', 'دسترسی ویژه'] },
  { duration: '3 ماه', price: '$219', benefits: ['پشتیبانی 24/7', 'گزارش‌های پیشرفته', 'مدیر اختصاصی'] },
  { duration: '6 ماه', price: '$399', benefits: ['همه امکانات','گزارش‌های پریمیوم','دسترسی زودهنگام'] }
]

export default function VIP(){
  return (
    <div style={{padding:'40px 6%'}}>
      <h2>پلن‌های VIP</h2>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',gap:18,marginTop:18}}>
        {plans.map((plan) => (
          <div key={plan.duration} className="glass-card" style={{padding:22}}>
            <h3>{plan.duration}</h3>
            <strong style={{fontSize:'2rem'}}>{plan.price}</strong>
            <ul style={{marginTop:12}}>
              {plan.benefits.map((item) => (<li key={item}>{item}</li>))}
            </ul>
            <button className="btn" style={{marginTop:16}}>خرید VIP</button>
          </div>
        ))}
      </div>
    </div>
  )
}
