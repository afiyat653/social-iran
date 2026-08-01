import React from 'react'

export default function About() {
  return (
    <main className="about-shell" style={{ padding: '40px 6%' }}>
      <div className="about-container">
        <section className="about-hero">
          <div>
            <p className="about-tagline">یک تیم، یک هدف، یک نگرش</p>
            <h1 className="about-title">سوشیال ایران؛ مرجع خدمات شبکه‌های اجتماعی</h1>
            <p className="about-description">
              سوشیال ایران با تمرکز بر رشد اصولی و تبلیغات هدفمند در شبکه‌های اجتماعی، همراه شماست تا کسب‌وکار شما در فضای دیجیتال بدرخشد.
            </p>
          </div>
          <div className="about-card-row">
            <div className="about-card about-card-highlight">
              <h2>خدمات هدفمند</h2>
              <p>ارائه‌ی پلن‌های افزایش فالوور، لایک، ویو و کامنت با تمرکز روی نتایج واقعی و هدایت‌شده.</p>
            </div>
            <div className="about-card about-card-solid">
              <h2>تیم خلاق و حرفه‌ای</h2>
              <p>تیم ما از متخصصان شبکه‌های اجتماعی تشکیل شده که هر پروژه را با دید استراتژیک و اجرا دقیق پیش می‌برند.</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <div className="about-panel">
            <h3>چرا سوشیال ایران؟</h3>
            <p>سوشیال ایران نه صرفاً یک سرویس، بلکه یک شریک رشد دیجیتال است. ما مسیر رشد شبکه‌ی اجتماعی شما را با تمرکز بر عملکرد، سرعت و تجربه کاربری هموار می‌کنیم.</p>
          </div>

          <div className="about-feature-row">
            <div className="about-card about-card-feature">
              <h4>رشد هوشمندانه</h4>
              <p>استراتژی‌های ما فقط جذب عدد نیست؛ بلکه حفظ مخاطب هدف و جلب اعتماد دنبال‌کننده‌هاست.</p>
            </div>
            <div className="about-card about-card-feature">
              <h4>حضور ثابت در شبکه‌ها</h4>
              <p>با برنامه‌ریزی دقیق تولید محتوا و تبلیغات، برند شما در شبکه‌های اجتماعی دیده می‌شود.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
