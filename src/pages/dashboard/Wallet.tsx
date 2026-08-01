import React from 'react'

type WalletStatus = 'تکمیل‌شده' | 'در حال پردازش'

type WalletHistoryItem = {
  label: string
  amount: string
  date: string
  status: WalletStatus
}

const history: WalletHistoryItem[] = [
  { label: 'شارژ کیف پول', amount: '$50', date: '۱۴۰۵/۱۱/۰۳', status: 'تکمیل‌شده' },
  { label: 'سفارش #IR-1996', amount: '$149', date: '۱۴۰۵/۱۰/۲۸', status: 'تکمیل‌شده' },
  { label: 'برداشت وجه', amount: '$20', date: '۱۴۰۵/۱۰/۲۵', status: 'در حال پردازش' }
]

const statusClass: Record<WalletStatus, string> = {
  'تکمیل‌شده': 'success',
  'در حال پردازش': 'pending'
}

export default function Wallet(){
  return (
    <div className="page-shell">
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:16}}>
        <div className="glass-card" style={{padding:22}}>
          <p style={{color:'#B5B5B5'}}>موجودی فعلی</p>
          <strong style={{fontSize:36}}>$120</strong>
          <p style={{marginTop:12,color:'#B5B5B5'}}>شارژ بعدی: ۱۴۰۵/۱۱/۱۰</p>
        </div>
        <div className="glass-card" style={{padding:22}}>
          <p style={{color:'#B5B5B5'}}>شارژ سریع</p>
          <div style={{display:'flex',gap:12,flexWrap:'wrap',marginTop:16}}>
            <button className="btn">کارت به کارت</button>
            <button className="btn btn-nav">کیف پول</button>
          </div>
        </div>
      </div>

      <div className="glass-card" style={{padding:22,marginTop:18}}>
        <h3>ترکیب هزینه</h3>
        <div className="chart-bar" style={{'--progress': '65%'} as React.CSSProperties}></div>
        <div style={{display:'flex',justifyContent:'space-between',marginTop:12,color:'#B5B5B5'}}>
          <span>سفارش</span><span>65%</span>
        </div>
      </div>

      <div className="glass-card" style={{padding:22,marginTop:18}}>
        <h3>تراکنش‌های اخیر</h3>
        <div style={{marginTop:14}}>
          {history.map((item) => (
            <div key={item.label + item.date} style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12,padding:'14px 0',borderBottom:'1px solid rgba(255,255,255,.08)'}}>
              <div>
                <strong>{item.label}</strong>
                <div style={{color:'#B5B5B5',marginTop:6}}>{item.date}</div>
              </div>
              <div style={{textAlign:'right'}}>
                <div>{item.amount}</div>
                <span className={`badge ${statusClass[item.status]}`}>{item.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
