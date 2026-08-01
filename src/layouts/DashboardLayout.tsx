import React from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'

const links = [
  { to: '/dashboard', label: 'خلاصه' },
  { to: '/dashboard/orders', label: 'سفارشات' },
  { to: '/dashboard/wallet', label: 'کیف پول' },
  { to: '/dashboard/vip', label: 'VIP' },
  { to: '/dashboard/settings', label: 'تنظیمات' },
  { to: '/dashboard/support', label: 'پشتیبانی' }
]

export default function DashboardLayout(){
  const location = useLocation()

  return (
    <div style={{display:'flex',gap:20,padding:'24px 6%',flexWrap:'wrap'}}>
      <aside style={{width:280}} className="glass-card">
        <h3>داشبورد کاربر</h3>
        <p style={{color:'var(--muted)',marginTop:8}}>امکانات حساب شما در یکجا جمع شده‌اند.</p>
        <nav style={{display:'flex',flexDirection:'column',gap:12,marginTop:16}}>
          {links.map((item) => {
            const isActive = location.pathname === item.to
            return (
              <Link key={item.to} to={item.to} style={{padding:'10px 12px',borderRadius:10,background:isActive ? 'rgba(255,107,107,0.12)' : 'transparent',color:isActive ? 'var(--accent)' : 'inherit',fontWeight:isActive ? 700 : 500}}>
                {item.label}
              </Link>
            )
          })}
        </nav>
      </aside>
      <main style={{flex:1,minWidth:280}}>
        <Outlet />
      </main>
    </div>
  )
}
