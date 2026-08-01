import React, { useState } from 'react'

const methods = [
  { title: 'کارت به کارت', details: 'شارژ سریع از طریق درگاه بانکی داخلی' },
  { title: 'کیف پول دیجیتال', details: 'پرداخت امن با کیف پول اختصاصی' },
  { title: 'پرداخت حضوری', details: 'هماهنگی و پشتیبانی ویژه برای مشتریان سازمانی' }
]

export default function Payments(){
  const [amount, setAmount] = useState('120000')
  const [method, setMethod] = useState(methods[0].title)
  const [status, setStatus] = useState<'idle'|'pending'|'success'|'error'>('idle')

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('pending')
    window.setTimeout(() => setStatus('success'), 500)
  }

  return (
    <div style={{padding:'40px 6%'}}>
      <h2>روش‌های پرداخت</h2>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',gap:18,marginTop:18}}>
        {methods.map(methodItem => (
          <div key={methodItem.title} className="glass-card" style={{padding:22}}>
            <h3>{methodItem.title}</h3>
            <p style={{color:'#B5B5B5'}}>{methodItem.details}</p>
            <button className="btn" style={{marginTop:14}}>شارژ کن</button>
          </div>
        ))}
      </div>

      <div className="glass-card" style={{padding:22,marginTop:24}}>
        <h3>شارژ کیف پول</h3>
        <form onSubmit={handleSubmit} style={{display:'grid',gap:14,maxWidth:420}}>
          <label>مبلغ ({amount} تومان)</label>
          <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="مبلغ به تومان" />
          <label>انتخاب روش</label>
          <select value={method} onChange={(e) => setMethod(e.target.value)}>
            {methods.map((methodItem) => (
              <option key={methodItem.title} value={methodItem.title}>{methodItem.title}</option>
            ))}
          </select>
          <button className="btn" type="submit">پرداخت و شارژ</button>
        </form>

        {status === 'pending' && <p style={{marginTop:16,color:'#f5a623'}}>در حال انتقال به درگاه پرداخت...</p>}
        {status === 'success' && <p style={{marginTop:16,color:'#81FBB8'}}>شارژ با موفقیت انجام شد! موجودی شما بروزرسانی شد.</p>}
        {status === 'error' && <p style={{marginTop:16,color:'#FF6B6B'}}>خطا در پرداخت. دوباره تلاش کنید.</p>}
      </div>
    </div>
  )
}
