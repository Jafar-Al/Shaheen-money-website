import { defineCopy } from './define';

/**
 * The labels of the two downloadable documents (the company profile and the
 * pitch deck, src/pages/[locale]/media/). Everything else in them is the
 * site's own copy and sourced facts, so the PDFs and the pages never say
 * different things.
 */
export const docs = defineCopy({
  en: {
    profile: {
      title: 'Company profile',
      description: 'Shaheen Money, a digital bank with one digital dollar account: who we are, what it does, what it costs, and how to reach us.',
    },
    deck: {
      title: 'Pitch deck',
      description:
        'Shaheen Money, a digital bank with one digital dollar account, in eleven slides: the problem, the app, the Connector network, pricing, trust and the team.',
    },
    edition: 'October 2026',
    company: 'Bankey LLC, doing business as Shaheen Money',
    whoWeAre: 'Who we are',
    product: 'The product',
    whyItMatters: 'Why it matters',
    people: 'People and principles',
    problem: 'The problem',
    answer: 'Our answer',
    app: 'The app',
    /* The app's own buttons (app 3.0): Add money and Withdraw on the home
       screen; Send, Get paid and Scan to pay under the falcon button. */
    appActions: ['Add money', 'Withdraw', 'Send', 'Get paid', 'Scan to pay'],
    appLead: 'One secure, global digital dollar account, on iPhone and Android.',
    connectors: 'Connectors',
    pricing: 'Pricing',
    problemTitle: 'People need a secure, global *account.*',
    problemLead:
      'Everything is priced in dollars. Money crossing a border still loses part of its value to fees and exchange-rate markups, and many people have no account to receive it into.',
    audiencesTitle: 'Who it’s for',
    audiences: [
      { title: 'Families', body: 'Your son sends from Berlin. It reaches your account instantly and for free. You collect cash at a MoneyGram near you.' },
      { title: 'Freelancers', body: 'A client in Europe pays your invoice. It arrives in your digital dollar account and stays there until you need it.' },
      { title: 'People abroad', body: 'You send support home for free, without borders. Your parents collect cash at a MoneyGram near them.' },
      { title: 'Shop owners', body: 'Your shop becomes a Connector and earns on every cash-out it hands over.' },
    ],
    trust: 'Trust',
    team: 'Team',
    contact: 'Contact',
    reach: 'Reach us',
    page: 'Page',
  },
  ar: {
    profile: {
      title: 'الملف التعريفي للشركة',
      description: 'شاهين موني، بنك رقمي بحساب واحد بالدولار الرقمي: من نحن، وماذا يقدّم، وكم يكلّف، وكيف تتواصل معنا.',
    },
    deck: {
      title: 'العرض التقديمي',
      description:
        'شاهين موني، بنك رقمي بحساب واحد بالدولار الرقمي، في إحدى عشرة شريحة: المشكلة، والتطبيق، وشبكة الموصّلين، والأسعار، والثقة، والفريق.',
    },
    edition: 'تشرين الأول 2026',
    company: 'Bankey LLC، وتعمل باسم شاهين موني',
    whoWeAre: 'من نحن',
    product: 'المنتج',
    whyItMatters: 'لماذا يهمّ هذا',
    people: 'الفريق والمبادئ',
    problem: 'المشكلة',
    answer: 'حلّنا',
    app: 'التطبيق',
    appActions: ['إضافة أموال', 'سحب', 'إرسال', 'استلام', 'امسح وادفع'],
    appLead: 'حساب واحد آمن وعالمي بالدولار الرقمي، على آيفون وأندرويد.',
    connectors: 'الموصّلون',
    pricing: 'الأسعار',
    problemTitle: 'الناس بدها حساب *آمن وعالمي.*',
    problemLead:
      'كل شي بالعالم مسعّر بالدولار. والمصاري اللي بتعبر الحدود لسّا بتخسر جزء من قيمتها على الرسوم وفروقات سعر الصرف، وكتير ناس ما عندهم حساب يستقبلوا عليه.',
    audiencesTitle: 'لمين شاهين؟',
    audiences: [
      { title: 'العائلات', body: 'ابنك بيبعتلك من برلين، وبتوصل لحسابك فوراً وبدون رسوم، وإنت بتسحبها كاش من MoneyGram قريب منك.' },
      { title: 'المستقلون', body: 'عميلك في أوروبا بيدفعلك الفاتورة، وبتوصل لحسابك بالدولار الرقمي، وبتحتفظ فيها لحد ما تحتاجها.' },
      { title: 'المغتربون', body: 'بتبعت لأهلك بدون حدود وبدون رسوم، وهنّي بيسحبوها كاش من MoneyGram قريب منهم.' },
      { title: 'أصحاب المحلات', body: 'محلّك بيصير موصّل، وبتكسب من كل عملية سحب بتسلّمها.' },
    ],
    trust: 'الثقة',
    team: 'الفريق',
    contact: 'التواصل',
    reach: 'تواصل معنا',
    page: 'صفحة',
  },
});
