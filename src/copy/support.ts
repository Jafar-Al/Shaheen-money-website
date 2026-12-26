import { defineCopy } from './define';

/** Shared form messages. Plain, specific, never blaming the visitor. */
export const formMessages = defineCopy({
  en: {
    required: 'This field is required.',
    email: 'Enter a valid email address, like name@example.com.',
    phone: 'Enter a mobile number with its country code.',
    tooLong: 'This is too long. Please shorten it.',
    consent: 'Please confirm so we can reply to you.',
    summary: 'Please fix the highlighted fields.',
    network: 'We couldn’t send this. Check your connection and try again.',
    server: 'Something went wrong on our side. Please try again in a few minutes.',
    rateLimited: 'Too many attempts. Please wait a few minutes and try again.',
    unavailable: 'This form is temporarily unavailable. Please try again later, or email us.',
    sending: 'Sending…',
    optional: '(optional)',
    privacyLink: 'Privacy Policy',
  },
  ar: {
    required: 'هذا الحقل مطلوب.',
    email: 'أدخل بريداً إلكترونياً صحيحاً، مثل name@example.com.',
    phone: 'أدخل رقم الهاتف المحمول مع رمز الدولة.',
    tooLong: 'النص أطول من المسموح. يرجى اختصاره.',
    consent: 'يرجى التأكيد لنتمكن من الرد عليك.',
    summary: 'يرجى تصحيح الحقول المحددة.',
    network: 'تعذّر الإرسال. تحقّق من اتصالك وحاول مرة أخرى.',
    server: 'حدث خطأ من جهتنا. يرجى المحاولة بعد بضع دقائق.',
    rateLimited: 'محاولات كثيرة. يرجى الانتظار بضع دقائق ثم المحاولة مجدداً.',
    unavailable: 'هذا النموذج متوقف مؤقتاً. يرجى المحاولة لاحقاً أو مراسلتنا بالبريد الإلكتروني.',
    sending: 'جارٍ الإرسال…',
    optional: '(اختياري)',
    privacyLink: 'سياسة الخصوصية',
  },
});

/**
 * Contact: a short message first (what to write about and what happens
 * next, as a numbered ledger), then the form, with every other way to reach
 * us beside it. The topic values are the ones the endpoint accepts
 * (src/lib/forms/schema.ts); only their labels live here. Cash-out questions
 * are account help: cash-out is always at MoneyGram, in the app.
 */
export const contactPage = defineCopy({
  en: {
    meta: {
      title: 'Contact Shaheen Money',
      description:
        'Contact Shaheen Money about your digital dollar account, a cash-out at MoneyGram®, a partnership, or press.',
    },
    title: 'Talk to *us*',
    lead: 'One secure, global account, and a team behind it. Tell us what you need and we’ll pass it to the people who can help.',
    stepsTitle: 'Before you write',
    steps: [
      {
        title: 'Choose what it’s about',
        body: 'Your account and the app, a partnership, the press, or anything else. It goes straight to the right team.',
      },
      {
        title: 'Give us the details',
        body: 'For a transfer or a cash-out, include the transaction reference from the app. Never include your password, PIN or card number.',
      },
      {
        title: 'We reply by email',
        body: 'We reply to the email address you give us, from the team that handles your topic.',
      },
    ],
    formTitle: 'Send us a *message*',
    topic: 'What is this about?',
    topics: {
      support: 'My account, the app or a cash-out',
      partnership: 'A partnership',
      press: 'Press and media',
      other: 'Something else',
    },
    name: 'Your name',
    email: 'Email',
    message: 'How can we help?',
    messageHint:
      'For a transfer or a cash-out, include the transaction reference from the app. Never include your password, PIN or card number.',
    consentBefore: 'I agree that Shaheen Money may handle these details to reply to me, as described in the',
    submit: 'Send message',
    emailTitle: 'Email',
    placesTitle: 'Where we are',
    channelsTitle: 'Official channels',
    pressTitle: 'Press and media',
    pressBody: 'Logos, brand rules and company documents are on the media page.',
    pressLink: 'Media and brand',
    securityTitle: 'Security issues',
    securityBody: 'Found a vulnerability? Report it privately: our disclosure details are on the security page.',
    success: {
      title: 'Message sent',
      body: 'Thanks for writing. We’ll reply to the email address you gave us.',
      next: 'Back to the homepage',
    },
  },
  ar: {
    meta: {
      title: 'تواصل مع شاهين موني',
      description:
        'تواصل مع شاهين موني بخصوص حسابك بالدولار الرقمي، أو سحب كاش من MoneyGram®\u200e، أو شراكة، أو الإعلام.',
    },
    title: 'احكي *معنا*',
    lead: 'حساب واحد آمن وعالمي، ووراه فريق حقيقي. احكيلنا شو بدك، ومنوصّل رسالتك للناس اللي بيقدروا يساعدوك.',
    stepsTitle: 'قبل ما تكتبلنا',
    steps: [
      {
        title: 'اختار الموضوع',
        body: 'حسابك والتطبيق، أو شراكة، أو الإعلام، أو أي شي تاني. رسالتك بتروح مباشرة للفريق المناسب.',
      },
      {
        title: 'اعطينا التفاصيل',
        body: 'إذا الموضوع عن تحويل أو سحب كاش، اكتب الرقم المرجعي للعملية من التطبيق. لا تكتب أبداً كلمة السر أو الرقم السري أو رقم البطاقة.',
      },
      {
        title: 'منرد عليك بالإيميل',
        body: 'منرد عليك على الإيميل اللي بتعطينا ياه، من الفريق المسؤول عن موضوعك.',
      },
    ],
    formTitle: 'ابعتلنا *رسالة*',
    topic: 'بخصوص شو؟',
    topics: {
      support: 'حسابي أو التطبيق أو سحب كاش',
      partnership: 'شراكة',
      press: 'الإعلام والصحافة',
      other: 'موضوع تاني',
    },
    name: 'اسمك',
    email: 'الإيميل',
    message: 'كيف فينا نساعدك؟',
    messageHint:
      'إذا الموضوع عن تحويل أو سحب كاش، اكتب الرقم المرجعي للعملية من التطبيق. لا تكتب أبداً كلمة السر أو الرقم السري أو رقم البطاقة.',
    consentBefore: 'بوافق إنو شاهين موني تستخدم هالبيانات لترد عليّ، متل ما هو موضّح في',
    submit: 'ابعت الرسالة',
    emailTitle: 'الإيميل',
    placesTitle: 'وين نحنا',
    channelsTitle: 'القنوات الرسمية',
    pressTitle: 'الإعلام والصحافة',
    pressBody: 'الشعارات وقواعد الهوية وملفات الشركة موجودة بصفحة الإعلام.',
    pressLink: 'الإعلام والهوية',
    securityTitle: 'المشاكل الأمنية',
    securityBody: 'لقيت ثغرة؟ بلّغنا عنها بشكل خاص: تفاصيل الإبلاغ موجودة بصفحة الأمان.',
    success: {
      title: 'وصلتنا رسالتك',
      body: 'شكراً إنك كتبتلنا. رح نرد عليك على الإيميل اللي عطيتنا ياه.',
      next: 'رجوع للصفحة الرئيسية',
    },
  },
});

export const formError = defineCopy({
  en: {
    meta: { title: 'We couldn’t send that: Shaheen Money', description: 'The form could not be sent.' },
    title: 'We couldn’t send that',
    body: 'Some details were missing or not valid. Go back, check the form and send it again.',
    back: 'Go back',
  },
  ar: {
    meta: { title: 'تعذّر الإرسال | شاهين موني', description: 'تعذّر إرسال النموذج.' },
    title: 'تعذّر الإرسال',
    body: 'بعض البيانات ناقصة أو غير صحيحة. ارجع وتحقّق من النموذج ثم أرسله مجدداً.',
    back: 'رجوع',
  },
});
