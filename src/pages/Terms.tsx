import React from 'react'

export default function Terms() {
  return (
    <main style={{ padding: '40px 6%', maxWidth: 980, margin: '0 auto' }}>
      <section style={{ textAlign: 'right', direction: 'rtl' }}>
        <h1 style={{ fontSize: 28, marginBottom: 12, color: 'var(--text-color)' }}>
          قوانین و مقررات سوشیال ایران
        </h1>
        <img
          src="/Images/logo.png"
          alt="سوشیال ایران"
          style={{ maxWidth: 220, display: 'block', margin: '0 0 20px auto' }}
        />
        <p style={{ lineHeight: 1.9, fontSize: 15, color: 'var(--text-color)' }}>
          کاربر گرامی لطفاً موارد زیر را جهت استفاده بهینه از خدمات سوشیال ایران به
          دقت مطالعه فرمایید. ورود کاربران به پنل و استفاده از خدمات ارائه شده به
          معنای آگاه بودن و پذیرفتن شرایط و قوانین و همچنین نحوه استفاده از
          سرویس‌‏ها و خدمات سوشیال ایران است.
        </p>

        <p style={{ lineHeight: 1.9, fontSize: 15, color: 'var(--text-color)' }}>
          توجه داشته باشید که ثبت سفارش نیز در هر زمان به معنی پذیرفتن کامل کلیه
          شرایط و قوانین سوشیال ایران از سوی کاربر است.
        </p>

        <div style={{ marginTop: 28 }}>
          <div
            style={{
              display: 'inline-flex',
              gap: 8,
              background: 'var(--surface-background)',
              padding: 6,
              borderRadius: 999,
              border: '1px solid var(--border-color)'
            }}
          >
            <button id="terms-site-btn" data-active="true" className="terms-btn">
              قوانین سایت
            </button>
            <button id="terms-panel-btn" data-active="false" className="terms-btn">
              قوانین پنل
            </button>
          </div>

          <div
            id="terms-questions"
            style={{
              marginTop: 18,
              borderRadius: 12,
              padding: 18,
              background: 'var(--surface-background)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-color)'
            }}
          >
            <p style={{ margin: 0, color: 'var(--muted-color)' }}>
              فهرست سوالات اینجا نمایش داده خواهد شد.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
