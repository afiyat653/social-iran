import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function AdminLayout(){
  return (
    <div style={{padding:'24px 6%'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:16}}>
        <div>
          <h2>پنل مدیریت</h2>
          <p>دسترسی سریع به گزارش‌ها، سفارش‌ها و تنظیمات پلتفرم.</p>
        </div>
        <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
          <Link className="btn" to="/admin">خانه</Link>
          <Link className="btn btn-nav" to="/admin/analytics">گزارش‌ها</Link>
          <Link className="btn btn-nav" to="/admin/coupons">کوپن‌ها</Link>
        </div>
      </div>
      <div style={{marginTop:24}}>
        <Outlet />
      </div>
    </div>
  )
}
