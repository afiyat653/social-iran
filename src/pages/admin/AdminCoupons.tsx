import React from 'react'

const coupons = [
  { code: 'IRVIP20', discount: '20%', expires: '۱۴۰۵/۱۲/۳۰', status: 'فعال' },
  { code: 'SOCIAL50', discount: '50%', expires: '۱۴۰۶/۰۱/۱۵', status: 'در انتظار' },
  { code: 'GROWTH10', discount: '10%', expires: '۱۴۰۶/۰۲/۲۰', status: 'منقضی شده' }
]

export default function AdminCoupons(){
  return (
    <div style={{padding:'24px 6%'}}>
      <h2>مدیریت کوپن‌ها</h2>
      <div className="glass-card" style={{padding:22,marginTop:18}}>
        <p>ایجاد، فعال‌سازی و پایش کوپن‌های معرفی و تخفیف خدمات.</p>
        <div style={{marginTop:18,overflowX:'auto'}}>
          <table style={{width:'100%',borderCollapse:'collapse'}}>
            <thead>
              <tr style={{color:'#B5B5B5',textAlign:'left'}}>
                <th style={{padding:'12px 8px'}}>کد</th>
                <th style={{padding:'12px 8px'}}>تخفیف</th>
                <th style={{padding:'12px 8px'}}>انقضا</th>
                <th style={{padding:'12px 8px'}}>وضعیت</th>
                <th style={{padding:'12px 8px'}}>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((coupon) => (
                <tr key={coupon.code} style={{borderTop:'1px solid rgba(255,255,255,.08)'}}>
                  <td style={{padding:'12px 8px'}}>{coupon.code}</td>
                  <td style={{padding:'12px 8px'}}>{coupon.discount}</td>
                  <td style={{padding:'12px 8px'}}>{coupon.expires}</td>
                  <td style={{padding:'12px 8px'}}>{coupon.status}</td>
                  <td style={{padding:'12px 8px'}}>
                    <button className="btn btn-nav" style={{padding:'8px 12px'}}>ویرایش</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
