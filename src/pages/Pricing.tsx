import React, { useState } from 'react'

export default function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState<'سه ماهه' | 'شش ماهه' | 'یکساله' | null>(null)

  return (
    <section style={{ padding: '40px 6%' }}>
      <div style={{ maxWidth: 760, margin: '0 auto', color: '#e2e8f0' }}>
        <h2>صفحه قیمت‌گذاری</h2>
        <p>این صفحه برای قرار دادن لیست قیمت‌ها و پلن‌های حساب آماده است. محتوا را می‌توانید راحت ویرایش کنید.</p>

        <div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
          <button type="button" onClick={() => setSelectedPlan('سه ماهه')}>انتخاب پلن سه ماهه</button>
          <button type="button" onClick={() => setSelectedPlan('شش ماهه')}>انتخاب پلن شش ماهه</button>
          <button type="button" onClick={() => setSelectedPlan('یکساله')}>انتخاب پلن یکساله</button>
        </div>

        {selectedPlan && <p style={{ marginTop: 16 }}>پلن انتخابی: {selectedPlan}</p>}
      </div>
    </section>
  )
}
