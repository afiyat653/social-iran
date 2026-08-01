import React, { useState } from 'react'

type OrderStatus = 'تکمیل‌شده' | 'در حال انجام' | 'در انتظار'

type Order = {
  id: string
  service: string
  status: OrderStatus
  date: string
  amount: string
}

const orders: Order[] = [
  { id: '#IR-2001', service: 'افزایش فالوور اینستاگرام', status: 'در حال انجام', date: '۱۴۰۵/۱۱/۰۵', amount: '$99' },
  { id: '#IR-1996', service: 'افزایش ویو یوتیوب', status: 'تکمیل‌شده', date: '۱۴۰۵/۱۰/۲۸', amount: '$149' },
  { id: '#IR-1988', service: 'افزایش اعضای کانال تلگرام', status: 'در انتظار', date: '۱۴۰۵/۱۱/۱۰', amount: '$79' },
  { id: '#IR-1973', service: 'لایک و کامنت اینستاگرام', status: 'تکمیل‌شده', date: '۱۴۰۵/۱۰/۲۵', amount: '$59' }
]

const statusClass: Record<OrderStatus, string> = {
  'تکمیل‌شده': 'success',
  'در حال انجام': 'pending',
  'در انتظار': 'danger'
}

const filters = ['همه', 'تکمیل‌شده', 'در حال انجام', 'در انتظار']

export default function Orders(){
  const [activeFilter, setActiveFilter] = useState('همه')
  const filtered = activeFilter === 'همه' ? orders : orders.filter(order => order.status === activeFilter)

  return (
    <div className="page-shell">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:12}}>
        <h2>سفارشات</h2>
        <div className="toolbar">
          {filters.map((filter) => (
            <div key={filter} className={`chip ${activeFilter === filter ? 'active' : ''}`} onClick={() => setActiveFilter(filter)}>{filter}</div>
          ))}
        </div>
      </div>

      <div className="glass-card" style={{padding:18,marginTop:18}}>
        <div style={{overflowX:'auto'}}>
          <table className="data-table">
            <thead>
              <tr>
                <th>سفارش</th>
                <th>سرویس</th>
                <th>وضعیت</th>
                <th>تاریخ</th>
                <th>مبلغ</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.service}</td>
                  <td><span className={`badge ${statusClass[order.status]}`}>{order.status}</span></td>
                  <td>{order.date}</td>
                  <td>{order.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
