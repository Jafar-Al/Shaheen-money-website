import { defineCopy } from './define';

/**
 * Chrome shared by every page.
 *
 * The navigation is four destinations and one action. There are no
 * dropdowns: a menu that has to be opened to be read is a menu the visitor
 * has to work out before they can use it, and with four items there is
 * nothing to hide. What used to sit behind "Product" is now sections of the
 * homepage, so `homeSections` links into it by anchor.
 */
export const common = defineCopy({
  en: {
    skipToContent: 'Skip to content',
    homeLabel: 'Shaheen Money home',
    nav: {
      label: 'Primary',
      about: { title: 'About', desc: 'Who we are and what we do' },
      business: { title: 'Business', desc: 'Connectors, companies and partners' },
      blog: { title: 'Blog', desc: 'Access, trust and money across borders' },
      contact: { title: 'Contact', desc: 'Reach the right team' },
      media: 'Media & brand',
      security: 'Security',
      getApp: 'Open your account',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      menu: 'Menu',
      switchLanguage: 'اقرأ هذه الصفحة بالعربية',
      switchLanguageShort: 'العربية',
    },
    /** Sections of the homepage, linked by anchor from the footer. */
    homeSections: {
      howItWorks: 'How it works',
      cashOut: 'Cash out',
      network: 'The network',
      pricing: 'What it costs',
      faq: 'Questions',
    },
    footer: {
      product: 'Product',
      company: 'Company',
      resources: 'Resources',
      legal: 'Legal',
      nav: 'Footer',
      getApp: 'Open your account',
      accessibility: 'Accessibility',
      reportVulnerability: 'Report a vulnerability',
      privacy: 'Privacy policy',
      terms: 'Terms of service',
      cookies: 'Cookies',
      language: 'Language',
      social: 'Shaheen Money on social media',
      companyDetails: 'Company details',
      officialApps: 'Only install Shaheen Money from the App Store or Google Play links on shaheen.money.',
      rights: 'All rights reserved.',
      /* Shown on every page next to "Your digital bank in dollars": what the
         company is, in one line. Do not shorten or drop it. */
      notBank: 'Shaheen Money is a financial technology company, not a bank.',
    },
    trust: {
      label: 'Regulation and safeguarding',
      licensed: 'Licensed',
      /* The strip is one line tall. The full safeguarding paragraph lives
         on /security; this is what fits, and it still only renders when
         that fact exists. The first phrase
         is what a phone keeps; TrustStrip splits it at the dash or the
         Arabic comma. The second phrase is the self-custody fact. */
      selfCustody: 'A secure account – we never hold your money',
      protect: 'How we protect your account',
      rating: 'rating',
      reviews: 'reviews',
    },
    download: {
      label: 'Open your account',
    },
    stores: {
      group: 'Download Shaheen Money',
      ios: { kicker: 'Download on the', name: 'App Store' },
      android: { kicker: 'Get it on', name: 'Google Play' },
    },
    ui: {
      illustrative: 'Illustrative',
      illustrativeHint: 'Sample screen. Names and amounts are examples.',
      /* Alt text for the app's screens (src/components/app/Device.astro). */
      screens: {
        home: 'The Shaheen Money app, home screen in light mode: the balance in USDC, Add money and Withdraw, and the latest activity.',
        homeDark: 'The same home screen in dark mode.',
        menu: 'The side menu in dark mode: Profile & settings, History, Help & support, Legal & privacy, the language, and the switch between Light and Dark.',
        pay: 'The Shaheen Money app after a tap on the falcon button: three options, Get paid, Send and Scan to pay.',
        withdraw: 'Withdraw in the Shaheen Money app: the way to choose is Cash pickup with MoneyGram, in minutes.',
        cashPickup: 'Cash pickup in the app: the amount, $200, and the button Continue to MoneyGram.',
      },
      /* Rubber-stamp labels: the honesty layer as a designed object. */
      stamp: {
        example: 'Example',
        corridors: 'Example corridors',
        corridor: 'Example corridor',
        sourced: 'Sourced',
        note: 'Note',
        // The operations console's generated data (src/admin/mock).
        mock: 'Mock data',
      },
      email: 'Email',
      website: 'Website',
      note: 'Note',
      source: 'Source',
      asOf: 'As of',
      opensNewTab: '(opens in a new tab)',
      minRead: 'min read',
      breadcrumbs: 'Breadcrumb',
      home: 'Home',
      contentNeeded: 'Content needed',
      updated: 'Updated',
      published: 'Published',
      back: 'Back',
      download: 'Download',
    },
  },
  ar: {
    skipToContent: 'انتقل إلى المحتوى',
    homeLabel: 'الصفحة الرئيسية لشاهين موني',
    nav: {
      label: 'التنقل الرئيسي',
      about: { title: 'من نحن', desc: 'من نحن وماذا نعمل' },
      business: { title: 'الأعمال', desc: 'الموصّلون والشركات والشركاء' },
      blog: { title: 'المدونة', desc: 'عن الوصول والثقة والمال عبر الحدود' },
      contact: { title: 'تواصل معنا', desc: 'وصّل رسالتك للفريق المناسب' },
      media: 'الإعلام والهوية',
      security: 'الأمان',
      getApp: 'افتح حسابك',
      openMenu: 'افتح القائمة',
      closeMenu: 'أغلق القائمة',
      menu: 'القائمة',
      switchLanguage: 'Read this page in English',
      switchLanguageShort: 'English',
    },
    homeSections: {
      howItWorks: 'كيف بيشتغل',
      cashOut: 'السحب النقدي',
      network: 'الشبكة',
      pricing: 'الكلفة',
      faq: 'أسئلة',
    },
    footer: {
      product: 'المنتج',
      company: 'الشركة',
      resources: 'المصادر',
      legal: 'قانوني',
      nav: 'روابط التذييل',
      getApp: 'افتح حسابك',
      accessibility: 'إمكانية الوصول',
      reportVulnerability: 'الإبلاغ عن ثغرة أمنية',
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الخدمة',
      cookies: 'ملفات تعريف الارتباط',
      language: 'اللغة',
      social: 'شاهين موني على وسائل التواصل',
      companyDetails: 'بيانات الشركة',
      officialApps: 'ثبّت تطبيق شاهين موني فقط من روابط App Store أو Google Play الموجودة على shaheen.money.',
      rights: 'جميع الحقوق محفوظة.',
      notBank: 'شاهين موني شركة تقنية مالية، وليست بنكاً.',
    },
    trust: {
      label: 'الترخيص وحماية الأموال',
      licensed: 'مرخّصة',
      selfCustody: 'حساب آمن، إحنا ما بنحتفظ بفلوسك',
      protect: 'كيف نحمي حسابك',
      rating: 'تقييم',
      reviews: 'مراجعة',
    },
    download: {
      label: 'افتح حسابك',
    },
    stores: {
      group: 'حمّل تطبيق شاهين موني',
      ios: { kicker: 'تنزيل من', name: 'App Store' },
      android: { kicker: 'احصل عليه من', name: 'Google Play' },
    },
    ui: {
      illustrative: 'مثال توضيحي',
      illustrativeHint: 'شاشة نموذجية. الأسماء والمبالغ أمثلة فقط.',
      screens: {
        home: 'تطبيق شاهين موني بالعربي، الشاشة الرئيسية بالوضع الداكن: الرصيد بعملة USDC، وزرّا إضافة الأموال والسحب، وآخر العمليات.',
        homeDark: 'الشاشة الرئيسية بالعربي بالوضع الداكن.',
        menu: 'القائمة الجانبية بالعربي بالوضع الداكن: الملف الشخصي والإعدادات، والسجل، والمساعدة والدعم، والشؤون القانونية والخصوصية، واللغة، ومفتاح التبديل بين الفاتح والداكن.',
        pay: 'تطبيق شاهين موني بعد الضغط على زر الصقر: ثلاثة خيارات، الاستلام والإرسال والدفع بمسح الرمز.',
        withdraw: 'السحب في تطبيق شاهين موني: الطريقة هي الاستلام النقدي من MoneyGram، خلال دقائق.',
        cashPickup: 'الاستلام النقدي في التطبيق: المبلغ 200 دولار، وزر المتابعة إلى MoneyGram.',
      },
      stamp: {
        example: 'مثال',
        corridors: 'أمثلة على مسارات',
        corridor: 'مسار على سبيل المثال',
        sourced: 'بمصدر موثّق',
        note: 'ملاحظة',
        mock: 'بيانات تجريبية',
      },
      email: 'البريد',
      website: 'الموقع',
      note: 'ملاحظة',
      source: 'المصدر',
      asOf: 'حتى تاريخ',
      opensNewTab: '(يفتح في نافذة جديدة)',
      minRead: 'دقائق قراءة',
      breadcrumbs: 'مسار التنقل',
      home: 'الرئيسية',
      contentNeeded: 'محتوى مطلوب',
      updated: 'آخر تحديث',
      published: 'تاريخ النشر',
      back: 'رجوع',
      download: 'تنزيل',
    },
  },
});
