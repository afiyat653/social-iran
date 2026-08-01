import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const enTranslation = {
  header: {
    topContact: 'Contact Us',
    orderTracking: 'Track Order',
    api: 'API',
    loginSignup: 'Login | Signup',
    logout: 'Logout',
    searchAria: 'Search',
    searchPlaceholder: 'Search site',
    nav: {
      home: 'Home',
      services: 'Services',
      freeServices: 'Free Services',
      blog: 'Blog'
    },
    contactDropdown: {
      about: 'About Us',
      contactUs: 'Contact Us',
      terms: 'Terms & Conditions'
    },
    language: {
      current: { fa: 'فارسی', en: 'English' },
      tooltip: { fa: 'فارسی', en: 'English' }
    }
  },
  footer: {
    brand: 'Social Iran',
    tagline: 'Top SMM services platform and social growth partner',
    links: {
      services: 'Services',
      pricing: 'Pricing',
      vip: 'VIP',
      payments: 'Payments',
      referral: 'Referral',
      docs: 'Docs',
      contact: 'Contact'
    },
    social: {
      instagram: 'Instagram',
      telegram: 'Telegram',
      linkedin: 'LinkedIn'
    },
    copyright: '©2026 All rights reserved'
  },
  pages: {
    home: {
      title: 'Home',
      description: 'This page is ready to edit. Place your content here.'
    },
    services: {
      title: 'Services',
      description: 'This page is ready for service descriptions and content. You can add text and service lists here.'
    },
    blog: {
      title: 'Blog',
      description: 'This page is empty and you can place articles, news, or posts here.'
    },
    docs: {
      title: 'Documentation',
      description: 'Use this page to add your API details or technical guide. Add the content you need.'
    },
    contact: {
      title: 'Contact',
      description: 'This page is ready for your contact details or communication form. Edit the content as needed.',
      heroAlt: 'Contact {{brandName}}',
      contactWithBrand: 'Contact {{brandName}}',
      contactDescription: 'For support and more information, use one of the methods below.',
      phoneLabel: 'Phone',
      telegramLabel: 'Telegram',
      emailLabel: 'Email',
      quickMessageTitle: 'Quick Message',
      quickMessageDescription: 'Click the buttons to contact us quickly via email or Telegram.',
      sendEmail: 'Send Email',
      sendTelegram: 'Send Telegram Message',
      formTitle: 'Contact Form',
      fullName: 'Full Name',
      phone: 'Phone Number',
      message: 'Message',
      sendMessage: 'Send Message',
      successMessage: 'Your message was sent successfully.'
    },
    notFound: {
      title: '404 - Page Not Found',
      description: 'This page is empty and you can place a custom error message here.'
    },
    login: {
      title: 'Login to Your Account',
      subtitle: 'Sign in to access your dashboard and orders.',
      badge: 'Welcome back',
      emailOrPhone: 'Email or Phone',
      password: 'Password',
      email: 'Email',
      fullName: 'Full Name',
      passwordPlaceholder: '••••••••',
      identifierPlaceholder: 'you@example.com or 09xxxxxxxxx',
      createAccount: 'Create Account',
      login: 'Login',
      signup: 'Signup',
      loginLink: 'Login',
      signupLink: 'Signup',
      googleButton: 'Continue with Google',
      noAccount: 'Don’t have an account?',
      error: 'The email or password is incorrect.'
    },
    signup: {
      title: 'Sign Up',
      subtitle: 'Create a new account and start using the platform.',
      badge: 'Fast and secure',
      methodsLabel: 'Signup method',
      phoneMethod: 'Phone number',
      emailMethod: 'Email',
      fullName: 'Full Name',
      email: 'Email',
      phoneLabel: 'Phone number',
      password: 'Password',
      namePlaceholder: 'Parsa Mohammadi',
      emailPlaceholder: 'you@example.com',
      phonePlaceholder: '09xxxxxxxxx',
      passwordPlaceholder: 'At least 8 characters',
      submit: 'Create Account',
      googleButton: 'Continue with Google',
      loginLink: 'Login',
      signupLink: 'Signup',
      haveAccount: 'Already have an account?',
      error: 'This email already exists or the information is incomplete.',
      errorFields: 'Please fill in all required fields.',
      errorPassword: 'Password must be at least 8 characters.',
      errorEmail: 'Please enter a valid email address.',
      errorPhone: 'Please enter a valid Iranian phone number starting with 09.',
      success: 'Account created successfully. You can now log in.'
    }
  ,
  support: {
    initial: 'Online support is ready to help. To start, enter your name, phone and message.',
    title: 'Online Support',
    openButton: 'Online Support',
    responseTime: 'Response within 1 minute',
    online: 'Online',
    offline: 'Offline',
    nameLabel: 'Full name',
    namePlaceholder: 'e.g. Alice Mehr',
    phoneLabel: 'Phone',
    phonePlaceholder: 'e.g. 0912XXXXXXX',
    messageLabel: 'Message',
    messagePlaceholder: 'Write your question or request',
    submit: 'Send to support',
    emailSubject: 'New support request',
    fillRequired: 'Please fill name, phone and message.',
    messageReceivedOnline: 'Your message was received. Support will reply shortly.',
    messageReceivedOffline: 'Your message was recorded and will be sent to support email.',
    agentReceived: 'Support received your message. Write reply below.',
    enterReply: 'Please enter reply text.',
    replySent: 'Your reply has been sent.'
  }
  }
}

const resources = {
  fa: {
    translation: {
      header: {
        topContact: 'ارتباط با ما',
        orderTracking: 'پیگیری سفارش',
        api: 'API',
        loginSignup: 'ورود | عضویت',
        logout: 'خروج',
        searchAria: 'جستجو',
        searchPlaceholder: 'جستجو در سایت',
        nav: {
          home: 'خانه',
          services: 'خدمات سوشیال',
          freeServices: 'خدمات رایگان',
          blog: 'بلاگ'
        },
        contactDropdown: {
          about: 'درباره ما',
          contactUs: 'تماس با ما',
          terms: 'قوانین و مقررات'
        },
        language: {
          current: { fa: 'فارسی', en: 'English' },
          tooltip: { fa: 'فارسی', en: 'English' }
        }
      },
      footer: {
        brand: 'سوشیال ایران',
        tagline: 'پلتفرم برتر خدمات SMM و رشد شبکه‌های اجتماعی',
        links: {
          services: 'خدمات',
          pricing: 'قیمت‌ها',
          vip: 'VIP',
          payments: 'پرداخت',
          referral: 'معرفی',
          docs: 'مستندات',
          contact: 'تماس'
        },
        social: {
          instagram: 'اینستاگرام',
          telegram: 'تلگرام',
          linkedin: 'لینکدین'
        },
        copyright: '©2026 تمامی حقوق محفوظ است'
      },
      pages: {
        home: {
          title: 'صفحه اصلی',
          description: 'این صفحه آماده ویرایش است. محتوای خود را اینجا قرار دهید.'
        },
        services: {
          title: 'صفحه خدمات',
          description: 'این صفحه برای درج خدمات و محتوا آماده است. می‌توانید متن‌ها و لیست خدمات را اینجا اضافه کنید.'
        },
        blog: {
          title: 'صفحه بلاگ',
          description: 'این صفحه خالی است و می‌توانید مقالات، اخبار یا مطالب خود را در اینجا قرار دهید.'
        },
        docs: {
          title: 'صفحه مستندات',
          description: 'این صفحه برای قرار دادن توضیحات API یا راهنمای فنی شما در نظر گرفته شده است. محتوای مورد نظر خود را اضافه کنید.'
        },
        contact: {
          title: 'صفحه تماس',
          description: 'این صفحه برای درج اطلاعات تماس یا فرم ارتباطی شما آماده است. محتوا را طبق نیاز خود ویرایش کنید.',
          heroAlt: 'تماس با {{brandName}}',
          contactWithBrand: 'تماس با {{brandName}}',
          contactDescription: 'برای پشتیبانی و دریافت اطلاعات بیشتر، از یکی از روش‌های زیر استفاده کنید.',
          phoneLabel: 'تلفن',
          telegramLabel: 'تلگرام',
          emailLabel: 'ایمیل',
          quickMessageTitle: 'ارسال سریع پیام',
          quickMessageDescription: 'روی دکمه‌ها کلیک کنید تا سریعاً از طریق ایمیل یا تلگرام با ما تماس بگیرید.',
          sendEmail: 'ارسال ایمیل',
          sendTelegram: 'ارسال پیام در تلگرام',
          formTitle: 'فرم تماس',
          fullName: 'نام کامل',
          phone: 'شماره تلفن',
          message: 'پیام',
          sendMessage: 'ارسال پیام',
          successMessage: 'پیام شما با موفقیت ثبت شد.'
        },
        notFound: {
          title: '۴۰۴ - صفحه پیدا نشد',
          description: 'این صفحه خالی است و می‌توانید پیام خطای اختصاصی خود را اینجا قرار دهید.'
        },
        login: {
          title: 'ورود به حساب',
          subtitle: 'برای دسترسی به داشبورد و سفارش‌های خود وارد حساب کاربری شوید.',
          badge: 'خوش آمدید',
          emailOrPhone: 'ایمیل یا شماره',
          password: 'رمز عبور',
          email: 'ایمیل',
          fullName: 'نام کامل',
          passwordPlaceholder: '••••••••',
          identifierPlaceholder: 'you@example.com یا ۰۹۱۲۳۴۵۶۷۸۹',
          createAccount: 'ایجاد حساب',
          login: 'ورود',
          signup: 'ثبت‌نام',
          loginLink: 'ورود',
          signupLink: 'ثبت‌نام',
          googleButton: 'ادامه با گوگل',
          noAccount: 'هنوز حساب ندارید؟',
          error: 'ایمیل یا رمز عبور اشتباه است.'
        },
        signup: {
          title: 'ثبت‌نام',
          subtitle: 'اکانت جدید بسازید و از امکانات پلتفرم استفاده کنید.',
          badge: 'سریع و امن',
          methodsLabel: 'روش ثبت‌نام',
          phoneMethod: 'شماره تلفن',
          emailMethod: 'ایمیل',
          fullName: 'نام کامل',
          email: 'ایمیل',
          phoneLabel: 'شماره تلفن',
          password: 'رمز عبور',
          namePlaceholder: 'پارسا محمدی',
          emailPlaceholder: 'you@example.com',
          phonePlaceholder: '۰۹۱۲۳۴۵۶۷۸۹',
          passwordPlaceholder: 'حداقل 8 کاراکتر',
          submit: 'ایجاد حساب',
          googleButton: 'ادامه با گوگل',
          loginLink: 'ورود',
          signupLink: 'ثبت‌نام',
          haveAccount: 'قبلاً حساب دارید؟',
          error: 'این ایمیل از قبل وجود دارد یا اطلاعات ناقص است.',
          errorFields: 'لطفاً تمام فیلدهای مورد نیاز را پر کنید.',
          errorPassword: 'رمز عبور باید حداقل ۸ کاراکتر باشد.',
          errorEmail: 'لطفاً یک ایمیل معتبر وارد کنید.',
          errorPhone: 'لطفاً شماره تلفن معتبر ایرانی را با ۰۹ وارد کنید.',
          success: 'حساب کاربری با موفقیت ایجاد شد. اکنون می‌توانید وارد شوید.'
        }
      },
      support: {
        initial: 'پشتیبانی آنلاین آماده پاسخ‌گویی است. برای شروع نام، شماره و پیام خود را وارد کنید.',
        title: 'پشتیبانی آنلاین',
        openButton: 'پشتیبانی',
        responseTime: 'پاسخ در کمتر از 1 دقیقه',
        online: 'آنلاین',
        offline: 'آفلاین',
        nameLabel: 'نام و نام خانوادگی',
        namePlaceholder: 'مثلاً مریم رضایی',
        phoneLabel: 'شماره تلفن',
        phonePlaceholder: 'مثلاً 0912XXXXXXX',
        messageLabel: 'پیام',
        messagePlaceholder: 'درخواست یا سوال خود را بنویسید',
        submit: 'ارسال به پشتیبانی',
        emailSubject: 'درخواست پشتیبانی جدید',
        fillRequired: 'لطفاً نام، شماره و پیام را کامل وارد کنید.',
        messageReceivedOnline: 'پیام شما ثبت شد. پشتیبان در لحظه پاسخ می‌دهد.',
        messageReceivedOffline: 'پیام شما ثبت شد و به ایمیل پشتیبانی ارسال خواهد شد.',
        agentReceived: 'پشتیبان پیام شما را دریافت کرد. برای پاسخ، در کادر پایین بنویسید.',
        enterReply: 'لطفاً برای پاسخ، متن را وارد کنید.',
        replySent: 'پاسخ شما برای کاربر ارسال شد.'
      }
    }
  },
  en: { translation: enTranslation },
  'en-UK': { translation: enTranslation }
}

i18n.use(initReactI18next).init({ resources, lng: 'fa', fallbackLng: ['fa', 'en-UK'], interpolation: { escapeValue: false } })

i18n.on('languageChanged', (lng) => {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lng
    document.documentElement.dir = lng === 'fa' ? 'rtl' : 'ltr'
  }
})

export default i18n
