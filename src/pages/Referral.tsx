import React from 'react'

export default function Referral(){
  return (
    <div style={{padding:'40px 6%'}}>
      <h2>برنامه معرفی دوستان</h2>
      <div className="glass-card" style={{padding:22,marginTop:18}}>
        <p>با دعوت دوستان، اعتبار بیشتر و کوپن‌های ویژه دریافت کنید.</p>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:16,marginTop:20}}>
          <div className="glass-card" style={{padding:18}}>
            <h3>کد دعوت شما</h3>
            <p style={{fontSize:24,letterSpacing:2,margin:'12px 0'}}>SIRAN2026</p>
          </div>
          <div className="glass-card" style={{padding:18}}>
            <h3>تخفیف برای هر معرفی</h3>
            <p style={{color:'#B5B5B5'}}>دوستان شما 10٪ تخفیف دریافت می‌کنند و شما اعتبار هدیه می‌گیرید.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
