import React, { useState } from 'react'

const faqItems = [
  {
    question: 'آیا استفاده از وب‌سایت سوشیال ایران رایگان است؟',
    answer: (
      <div>
        <p style={{ margin: '0 0 12px', lineHeight: 1.8 }}>
          بله. استفاده از <strong>سایت سوشیال ایران کاملاً رایگان</strong> بوده و هیچ هزینه‌ای
          برای ثبت‌نام در پنل دریافت نمی‌شود. برخی افراد ممکن است آدرس سایت را با مبالغ بالا بفروشند؛
          کاربران باید از واریز هرگونه مبلغ به اشخاص غیررسمی خودداری کنند.
        </p>
        <p style={{ margin: 0, lineHeight: 1.8 }}>
          ثبت‌نام در سوشیال ایران همیشه رایگان خواهد بود.
        </p>
      </div>
    )
  },
  {
    question: 'شرایط استرداد وجه چگونه است؟',
    answer: (
      <div>
        <p style={{ margin: '0 0 12px', lineHeight: 1.8 }}>
          در صورت واریز اشتباه، درخواست عودت وجه <strong>تنها تا ۲۴ ساعت پس از پرداخت</strong> قابل بررسی است.
          مبلغ پرداختی پس از <strong>کسر هزینه انتقال و درگاه پرداخت</strong> به همان شماره کارت یا حساب بانکی مشتری بازگردانده خواهد شد.
        </p>
        <p style={{ margin: 0, lineHeight: 1.8 }}>
          برای مبالغ کمتر از <strong>۵۰۰ هزار تومان</strong>، به دلیل پیچیدگی‌های حسابداری، امکان بازگشت وجه وجود ندارد.
        </p>
        <p style={{ margin: '12px 0 0', lineHeight: 1.8 }}>
          جهت پیگیری موارد مرتبط با استرداد وجه، کاربران موظف به ارسال <strong>تیکت پشتیبانی</strong> هستند.
        </p>
      </div>
    )
  },
  {
    question: 'قبل از خرید چه نکاتی را باید رعایت کنم؟',
    answer: (
      <div>
        <p style={{ margin: '0 0 12px', lineHeight: 1.8 }}>
          کاربران <strong>قبل از خرید موظف به مطالعه‌ی توضیحات کامل سرویس‌ها</strong> هستند تا از تمامی جزئیات خدمات خریداری‌شده آگاهی داشته باشند.
        </p>
        <p style={{ margin: 0, lineHeight: 1.8 }}>
          همچنین باید اطمینان حاصل کنید که پیج موردنظر <strong>عمومی (Public)</strong> باشد و در حالت خصوصی (Private) قرار نداشته باشد.
        </p>
      </div>
    )
  },
  {
    question: 'آیا می‌توان سفارش را همزمان در پنل‌ها یا سرویس‌های دیگر ثبت کرد؟',
    answer: (
      <div>
        <p style={{ margin: 0, lineHeight: 1.8 }}>
          تا زمانی که سفارش در حال پردازش است، کاربران نباید از سایر سرورها یا پنل‌های دیگر
          (چه داخل و چه خارج از سوشیال ایران) برای همان پیج سفارش ثبت کنند.
          در غیر این صورت، سوشیال ایران هیچ مسئولیتی در قبال مشکلات احتمالی نخواهد داشت و مبلغ نیز <strong>قابل عودت نخواهد بود</strong>.
        </p>
      </div>
    )
  },
  {
    question: 'مسئولیت محتوای صفحات اجتماعی که به آن‌ها خدمات ارائه می‌شود با چه کسی است؟',
    answer: (
      <div>
        <p style={{ margin: 0, lineHeight: 1.8 }}>
          با توجه به <strong>اتوماتیک بودن سرویس‌ها</strong>، مسئولیت تمامی محتوای صفحات اجتماعی بر عهده‌ی صاحب صفحه است و سوشیال ایران هیچ‌گونه مسئولیتی در قبال محتوا ندارد.
        </p>
      </div>
    )
  },
  {
    question: 'اگر پیج یا کانال محتوای مجرمانه یا مغایر با قوانین جمهوری اسلامی ایران داشته باشد چه می‌شود؟',
    answer: (
      <div>
        <p style={{ margin: 0, lineHeight: 1.8 }}>
          در صورتی که پیج یا کانالی که در سوشیال ایران سفارش ثبت کرده، دارای محتوای مجرمانه
          یا مغایر با قوانین جمهوری اسلامی ایران باشد، سفارش بدون اطلاع قبلی لغو شده و
          موضوع به پلیس فتا گزارش خواهد شد.
        </p>
      </div>
    )
  },
  {
    question: 'آیا وارد کردن شماره موبایل و ایمیل صحیح ضروری است؟',
    answer: (
      <div>
        <p style={{ margin: 0, lineHeight: 1.8 }}>
          کاربران موظف‌اند <strong>شماره موبایل و ایمیل صحیح</strong> خود را در هنگام ثبت‌نام وارد کنند تا در صورت بروز مشکل، ارتباط با آن‌ها امکان‌پذیر باشد.
        </p>
      </div>
    )
  },
  {
    question: 'پرداخت‌ها و خط‌مشی رازداری چگونه است؟',
    answer: (
      <div>
        <p style={{ margin: '0 0 12px', lineHeight: 1.8 }}>
          تمامی کاربران با ثبت سفارش، تمامی قوانین و مقررات سایت را پذیرفته‌اند و مسئولیت هرگونه بی‌توجهی به قوانین بر عهده‌ی خود آن‌ها خواهد بود.
        </p>
        <p style={{ margin: 0, lineHeight: 1.8 }}>
          تمامی پرداخت‌ها تنها از طریق وب‌سایت رسمی سوشیال ایران انجام می‌شود. در صورت واریز وجه به هر حساب دیگری، مسئولیت و عواقب آن بر عهده‌ی خود خریدار خواهد بود.
        </p>
      </div>
    )
  },
  {
    question: 'آیا بازگشت وجه پس از افزایش اعتبار امکان‌پذیر است؟',
    answer: (
      <div>
        <p style={{ margin: 0, lineHeight: 1.8 }}>
          بازگشت وجه پس از افزایش اعتبار امکان‌پذیر نیست.
        </p>
      </div>
    )
  },
  {
    question: 'آیا خریدهای خارج از وب‌سایت رسمی سوشیال ایران معتبر هستند؟',
    answer: (
      <div>
        <p style={{ margin: 0, lineHeight: 1.8 }}>
          پرداخت‌ها و خریدهای انجام‌شده خارج از وب‌سایت رسمی سوشیال ایران هیچ اعتباری ندارند و مجموعه در قبال آن‌ها هیچ مسئولیتی نخواهد داشت.
          وب‌سایت رسمی سوشیال ایران تنها مرجع معتبر برای خرید و پشتیبانی خدمات است.
        </p>
      </div>
    )
  },
  {
    question: 'چگونه با افراد سودجو یا کلاهبردار برخورد می‌شود؟',
    answer: (
      <div>
        <p style={{ margin: 0, lineHeight: 1.8 }}>
          در صورت شناسایی افراد سودجو یا کلاهبردار که با نام سوشیال ایران فعالیت می‌کنند، حساب کاربری آن‌ها مسدود شده و موضوع از طریق وکیل مجموعه به پلیس فتا ارجاع داده خواهد شد.
        </p>
      </div>
    )
  },
  {
    question: 'آیا خدمات و پشتیبانی از طریق شبکه‌های اجتماعی ارائه می‌شود؟',
    answer: (
      <div>
        <p style={{ margin: 0, lineHeight: 1.8 }}>
          هیچ‌گونه خدمات و پشتیبانی از طریق شبکه‌های اجتماعی یا پیام‌رسان‌ها ارائه نمی‌شود.
          پشتیبانی و فروش صرفاً از طریق وب‌سایت رسمی سوشیال ایران انجام می‌شود.
          هرگونه پیامک، تماس یا مکالمه خارج از تیکت رسمی سایت، مورد استناد نخواهد بود.
        </p>
      </div>
    )
  },
  {
    question: 'راه رسمی ارتباط با پشتیبانی چیست؟',
    answer: (
      <div>
        <p style={{ margin: 0, lineHeight: 1.8 }}>
          تیکت پشتیبانی تنها راه رسمی ارتباط با مجموعه سوشیال ایران است.
          توصیه می‌شود برای هرگونه تعامل با مجموعه، تنها از طریق ارسال تیکت در وب‌سایت اقدام نمایید.
        </p>
      </div>
    )
  },
  {
    question: 'مرجع رسمی سوشیال ایران کدام است؟',
    answer: (
      <div>
        <p style={{ margin: '0 0 12px', lineHeight: 1.8 }}>
          تنها مرجع رسمی ارائه خدمات سوشیال ایران، وب‌سایت و کانال رسمی تلگرام این مجموعه است.
        </p>
        <p style={{ margin: 0, lineHeight: 1.8 }}>
          وب‌سایت رسمی: <strong>socialiran.ir</strong>
          <br />کانال تلگرام: <strong>سوشیال ایران</strong>
        </p>
      </div>
    )
  }
]

export default function Terms() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <main style={{ padding: '40px 6%', maxWidth: 980, margin: '0 auto' }}>
      <section style={{ textAlign: 'right', direction: 'rtl' }}>
        <h1 style={{ fontSize: 30, marginBottom: 14, color: 'var(--text-color)' }}>
          قوانین و مقررات وب‌سایت سوشیال ایران
        </h1>
        <img
          src="/Images/logo.png"
          alt="سوشیال ایران"
          style={{ maxWidth: 220, display: 'block', margin: '0 0 20px auto' }}
        />

        <p style={{ lineHeight: 1.9, fontSize: 15, color: 'var(--text-color)', marginBottom: 14 }}>
          استفاده از خدمات وب‌سایت <strong>سوشیال ایران</strong> به منزله‌ی پذیرش تمامی قوانین و مقررات این مجموعه است.
          لطفاً قبل از استفاده از خدمات، قوانین زیر را با دقت مطالعه کنید.
        </p>

        <div style={{ display: 'grid', gap: 12 }}>
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={item.question}
                style={{
                  borderRadius: 14,
                  border: '1px solid var(--border-color)',
                  background: 'var(--surface-background)',
                  overflow: 'hidden'
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '18px 20px',
                    fontSize: 16,
                    fontWeight: 600,
                    color: 'var(--text-color)',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'right'
                  }}
                >
                  <span>{item.question}</span>
                  <span
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 999,
                      border: '1px solid var(--border-color)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 20,
                      lineHeight: 1,
                      transition: 'transform 0.2s ease',
                      transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)'
                    }}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div style={{ padding: '0 20px 18px', color: 'var(--text-color)' }}>
                    {item.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>
    </main>
  )
}
