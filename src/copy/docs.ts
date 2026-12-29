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
      description: 'Shaheen Money, a global wallet and peer-to-peer payment network: who we are, what it does, why it matters, and how to reach us.',
    },
    deck: {
      title: 'Pitch deck',
      description:
        'Shaheen Money, a global wallet and peer-to-peer payment network, in ten slides: the problem, the app, cash-out with MoneyGram®, pricing, trust and the team.',
    },
    edition: 'December 2026',
    company: 'Bankey LLC, doing business as Shaheen Money',
    whoWeAre: 'Who we are',
    product: 'What it does',
    whyItMatters: 'Why it matters',
    people: 'People and principles',
    valuesContact: 'Values and contact',
    founderTitle: 'From our founder',
    reachLabels: { email: 'Email', web: 'Web', cities: 'Cities', follow: 'Follow' },
    dollarNote:
      'A digital dollar is a stablecoin: a digital token designed to keep the value of one US dollar. It is not a deposit and is not issued by Shaheen Money.',
    problem: 'The problem',
    answer: 'Our answer',
    app: 'The app',
    /* The app's own buttons (app 3.0): Add money and Withdraw on the home
       screen; Send, Get paid and Scan to pay under the falcon button. */
    appActions: ['Add money', 'Withdraw', 'Send', 'Get paid', 'Scan to pay'],
    appLead: 'A global wallet and peer-to-peer payment network, on iPhone and Android.',
    pricing: 'Pricing',
    problemTitle: 'People need a secure, global *account.*',
    problemLead:
      'Everything is priced in dollars. Money crossing a border still loses part of its value to fees and exchange-rate markups, and many people have no account to receive it into.',
    audiencesTitle: 'Who it’s for',
    audiences: [
      { title: 'Families', body: 'Your son sends from Berlin. It reaches your account instantly and for free. You collect cash at a MoneyGram® near you.' },
      { title: 'Freelancers', body: 'A client in Europe pays your invoice. It arrives in your digital dollar account and stays there until you need it.' },
      { title: 'People abroad', body: 'You send support home for free, without borders. Your parents collect cash at a MoneyGram® near them.' },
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
      description: 'شاهين موني، محفظة عالمية وشبكة دفع بين الأشخاص: من نحن، وماذا يقدّم، ولماذا يهمّ، وكيف تتواصل معنا.',
    },
    deck: {
      title: 'العرض التقديمي',
      description:
        'شاهين موني، محفظة عالمية وشبكة دفع بين الأشخاص، في عشر شرائح: المشكلة، والتطبيق، والسحب النقدي مع MoneyGram®\u200e، والأسعار، والثقة، والفريق.',
    },
    edition: 'كانون الأول 2026',
    company: 'Bankey LLC، وتعمل باسم شاهين موني',
    whoWeAre: 'من نحن',
    product: 'ماذا يقدّم',
    whyItMatters: 'لماذا يهمّ هذا',
    people: 'الفريق والمبادئ',
    valuesContact: 'القيم والتواصل',
    founderTitle: 'كلمة المؤسس',
    reachLabels: { email: 'البريد', web: 'الموقع', cities: 'المدن', follow: 'تابعنا' },
    dollarNote:
      'الدولار الرقمي عملة مستقرة: رمز رقمي مصمَّم ليحافظ على قيمة دولار أمريكي واحد. وهو ليس وديعة، ولا تُصدره شاهين موني.',
    problem: 'المشكلة',
    answer: 'حلّنا',
    app: 'التطبيق',
    appActions: ['إضافة أموال', 'سحب', 'إرسال', 'استلام', 'امسح وادفع'],
    appLead: 'محفظة عالمية وشبكة دفع بين الأشخاص، على آيفون وأندرويد.',
    pricing: 'الأسعار',
    problemTitle: 'الناس بدها حساب *آمن وعالمي.*',
    problemLead:
      'كل شي بالعالم مسعّر بالدولار. والأموال اللي بتعبر الحدود لسّا بتخسر جزء من قيمتها على الرسوم وفروقات سعر الصرف، وكتير ناس ما عندهم حساب يستقبلوا عليه.',
    audiencesTitle: 'لمين شاهين؟',
    audiences: [
      { title: 'العائلات', body: 'ابنك بيبعتلك من برلين، وبتوصل لحسابك فوراً وبدون رسوم، وإنت بتسحبها كاش من MoneyGram®\u200e قريب منك.' },
      { title: 'المستقلون', body: 'عميلك في أوروبا بيدفعلك الفاتورة، وبتوصل لحسابك بالدولار الرقمي، وبتحتفظ فيها لحد ما تحتاجها.' },
      { title: 'المغتربون', body: 'بتبعت لأهلك بدون حدود وبدون رسوم، وهنّي بيسحبوها كاش من MoneyGram®\u200e قريب منهم.' },
    ],
    trust: 'الثقة',
    team: 'الفريق',
    contact: 'التواصل',
    reach: 'تواصل معنا',
    page: 'صفحة',
  },
});
