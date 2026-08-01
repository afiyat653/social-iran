import React from 'react'
import { Link } from 'react-router-dom'
import { adminStats } from '../../data/siteContent'

const recentOrders = [
  { id: '#IR-1221', client: 'شرکت البرز', status: 'در حال انجام', amount: '$220' },
  { id: '#IR-1218', client: 'مجله دیجیتال', status: 'تکمیل‌شده', amount: '$480' },
  { id: '#IR-1210', client: 'استارتاپ آوا', status: 'در انتظار', amount: '$130' }
]

export default function AdminDashboard(){
  return (
    <div style={{padding:'24px 6%'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:16}}>
        <div>
          <h2>پنل ادمین</h2>
          <p>مدیریت سفارش‌ها، کاربران و گزارش‌های درآمدی در یک مکان واحد.</p>
        </div>
        <Link className="btn" to="/dashboard">بازگشت به داشبورد</Link>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:16,marginTop:18}}>
        {adminStats.map((item) => (
          <div key={item.label} className="glass-card" style={{padding:20}}>
            <p style={{color:'var(--muted)',marginBottom:8}}>{item.label}</p>
            <strong style={{fontSize:28}}>{item.value}</strong>
          </div>
        ))}
      </div>

      <div className="glass-card" style={{padding:22,marginTop:18}}>
        <h3>کلیدهای مدیریت</h3>
        <div style={{display:'flex',gap:10,flexWrap:'wrap',marginTop:12}}>
          <Link className="btn" to="/admin/analytics">گزارش‌ها</Link>
          <Link className="btn" to="/admin/coupons">کوپن‌ها</Link>
          <button className="btn">مدیریت کاربران</button>
          <button className="btn">سفارش‌های جدید</button>
        </div>
      </div>

      <div className="glass-card" style={{padding:22,marginTop:18}}>
        <h3>سفارش‌های اخیر</h3>
        <div style={{overflowX:'auto',marginTop:12}}>
          <table style={{width:'100%',borderCollapse:'collapse'}}>
            <thead>
              <tr style={{color:'#B5B5B5',textAlign:'left'}}>
                <th style={{padding:'12px 8px'}}>سفارش</th>
                <th style={{padding:'12px 8px'}}>مشتری</th>
                <th style={{padding:'12px 8px'}}>وضعیت</th>
                <th style={{padding:'12px 8px'}}>مبلغ</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} style={{borderTop:'1px solid rgba(255,255,255,.08)'}}>
                  <td style={{padding:'12px 8px'}}>{order.id}</td>
                  <td style={{padding:'12px 8px'}}>{order.client}</td>
                  <td style={{padding:'12px 8px'}}>{order.status}</td>
                  <td style={{padding:'12px 8px'}}>{order.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
