import React from 'react'

const metrics = [
  { title: 'بازدید روزانه', value: '4,820' },
  { title: 'نرخ تبدیل', value: '8.9%' },
  { title: 'درآمد ماهانه', value: '$12,980' },
  { title: 'سفارش‌های موفق', value: '1,230' }
]

const topServices = [
  { name: 'فالوور اینستاگرام', growth: '18%' },
  { name: 'ویو یوتیوب', growth: '14%' },
  { name: 'اعضای تلگرام', growth: '12%' }
]

export default function AdminAnalytics(){
  return (
    <div className="page-shell">
      <h2>گزارش‌های مدیریتی</h2>
      <div className="card-grid" style={{marginTop:18}}>
        {metrics.map((metric) => (
          <div key={metric.title} className="glass-card" style={{padding:22}}>
            <p style={{color:'#B5B5B5',marginBottom:10}}>{metric.title}</p>
            <strong style={{fontSize:28}}>{metric.value}</strong>
          </div>
        ))}
      </div>

      <div className="glass-card" style={{padding:22,marginTop:22}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:12}}>
          <div>
            <h3>عملکرد ماه</h3>
            <p style={{color:'#B5B5B5',marginTop:6}}>تحلیل وضعیت کلی سفارش‌ها و درآمد در ۳۰ روز گذشته.</p>
          </div>
          <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
            <span className="badge success">رشد ۱۲٪</span>
            <span className="badge pending">بازدید ۸.۹٪</span>
          </div>
        </div>

        <div className="chart-grid">
          <div className="chart-card">
            <p style={{color:'#B5B5B5'}}>سفارش‌های تکمیل‌شده</p>
            <div className="chart-bar" style={{'--progress': '82%'} as React.CSSProperties}></div>
            <p style={{marginTop:12}}>82% از هدف ماهانه</p>
          </div>
          <div className="chart-card">
            <p style={{color:'#B5B5B5'}}>ارزش سفارش</p>
            <div className="chart-bar" style={{'--progress': '74%'} as React.CSSProperties}></div>
            <p style={{marginTop:12}}>74% رشد نسبت به ماه قبل</p>
          </div>
          <div className="chart-card">
            <p style={{color:'#B5B5B5'}}>میزان رضایت</p>
            <div className="chart-bar" style={{'--progress': '88%'} as React.CSSProperties}></div>
            <p style={{marginTop:12}}>نسبت بازخورد مثبت</p>
          </div>
        </div>
      </div>

      <div className="glass-card" style={{padding:22,marginTop:22}}>
        <h3>پر فروش‌ترین خدمات</h3>
        <div className="chart-legend">
          {topServices.map((item) => (
            <div key={item.name} className="legend-item">
              <span className="legend-swatch"></span>
              <div>
                <strong>{item.name}</strong>
                <div style={{color:'#B5B5B5',fontSize:'0.95rem'}}>{item.growth} رشد</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
