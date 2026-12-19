import { defineCopy } from './define';

/** The media page: the company documents, the brand assets and the facts a
 *  journalist checks. */
export const media = defineCopy({
  en: {
    meta: {
      title: 'Media and brand: Shaheen Money',
      description:
        'Shaheen Money logos, brand colours, typography and company documents, with the rules for using them, and who to contact for press.',
    },
    title: 'Media and *brand*',
    lead:
      'The falcon, the colours and the type, in the files we actually use. Take them from here rather than from a screenshot of the site.',
    logoTitle: 'The mark',
    logoLead:
      'One mark, two colourways. Everything below is generated from the same vector master the website renders, so the file you download is the mark, not a copy of it.',
    download: 'Download',
    rulesTitle: 'Using the mark',
    rules: [
      { title: 'Keep it clear', body: 'Leave clear space around the mark of at least half its height on every side.' },
      { title: 'Keep it legible', body: 'Never render the mark smaller than 24 pixels, or 8 millimetres in print.' },
      { title: 'Keep the colours', body: 'Navy on light, white on navy. Do not recolour the mark, rotate it, outline it or add effects.' },
      {
        title: 'Keep it separate',
        body: 'Do not lock the mark up with another logo, and do not use it to suggest a partnership that does not exist.',
      },
    ],
    coloursTitle: 'Colours',
    coloursLead:
      'Night for the digital world, Paper for the physical one. Signal cyan is an accent on Night only; on Paper it becomes Signal ink. Neither passes contrast on the other surface.',
    typeTitle: 'Typography',
    typeLead: 'All five are open-licensed, so you can use them in your own layout.',
    licence: 'Licence',
    docsTitle: 'Company documents',
    appTitle: 'The app',
    appLead: 'The app as it shows itself, in light mode and dark: the home screen, the falcon button and its three options, and a withdrawal to cash at MoneyGram. Use these rather than a photo of a phone; the names and amounts are examples.',
    pressTitle: 'Press enquiries',
    pressBody: 'For interviews, comment or anything else, write to us and say it is a press enquiry.',
    pressCta: 'Contact us',
    factsTitle: 'The facts',
    company: 'Company',
    founded: 'Founder and CEO',
    description: 'What Shaheen Money is',
    descriptionBody:
      'A neo digital bank, in partnership with MoneyGram, OwlPay and Stellar: one secure, global digital dollar account that lets people receive money from abroad instantly and for free, cash it out at a MoneyGram near them, and pay or send anywhere, without borders, for free.',
  },
  ar: {
    meta: {
      title: 'الإعلام والهوية | شاهين موني',
      description:
        'شعارات شاهين موني وألوانها وخطوطها وملفات الشركة، مع قواعد استخدامها، ومع من تتواصل للاستفسارات الصحفية.',
    },
    title: 'الإعلام *والهوية*',
    lead: 'الصقر والألوان والخطوط، بالملفات اللي منستخدمها فعلياً. خذها من هون، مش من صورة للموقع.',
    logoTitle: 'الشعار',
    logoLead:
      'شعار واحد بلونين. كل الملفات تحت مولّدة من نفس الملف المتجهي اللي بيعرضه الموقع، فاللي بتنزّله هو الشعار نفسه مش نسخة عنه.',
    download: 'تنزيل',
    rulesTitle: 'استخدام الشعار',
    rules: [
      { title: 'اترك مساحة حوله', body: 'اترك مساحة فارغة حول الشعار لا تقل عن نصف ارتفاعه من كل جهة.' },
      { title: 'خلّيه واضح', body: 'لا تعرض الشعار بحجم أصغر من 24 بكسل، أو 8 ملليمترات في الطباعة.' },
      {
        title: 'حافظ على الألوان',
        body: 'كحلي على الفاتح، وأبيض على الكحلي. لا تغيّر لون الشعار ولا تدوّره ولا تضيف له حدوداً أو تأثيرات.',
      },
      {
        title: 'خلّيه لحاله',
        body: 'لا تدمج الشعار مع شعار آخر، ولا تستخدمه بشكل يوحي بشراكة غير موجودة.',
      },
    ],
    coloursTitle: 'الألوان',
    coloursLead:
      'الليل للعالم الرقمي، والورق للعالم الملموس. السماوي لمسة على الليل فقط، وعلى الورق بيصير «حبر الإشارة». ولا واحد منهما يحقق التباين المطلوب على السطح الثاني.',
    typeTitle: 'الخطوط',
    typeLead: 'الخطوط الخمسة مفتوحة الترخيص، فبتقدر تستخدمها بتصميمك.',
    licence: 'الترخيص',
    docsTitle: 'ملفات الشركة',
    appTitle: 'التطبيق',
    appLead: 'التطبيق كما يعرض نفسه، بالوضع الفاتح والداكن: الشاشة الرئيسية، وزر الصقر وخياراته الثلاثة، والسحب نقداً من MoneyGram. استخدمها بدل تصوير شاشة الهاتف، والأسماء والمبالغ الظاهرة أمثلة فقط.',
    pressTitle: 'الاستفسارات الصحفية',
    pressBody: 'للمقابلات أو التعليقات أو أي شيء آخر، راسلنا واذكر أن الاستفسار صحفي.',
    pressCta: 'تواصل معنا',
    factsTitle: 'معلومات أساسية',
    company: 'الشركة',
    founded:'المؤسس والرئيس التنفيذي',
    description: 'ما هو شاهين موني',
    descriptionBody:
      'بنك رقمي من الجيل الجديد، بشراكة مع MoneyGram و OwlPay و Stellar: حساب واحد آمن وعالمي بالدولار الرقمي، بيخلّي الناس تستقبل أموالها من برّا فوراً وبدون رسوم، وتسحبها كاش من MoneyGram قريب منها، وتدفع أو تبعت لأي مكان، بدون حدود وبدون رسوم.',
  },
});
