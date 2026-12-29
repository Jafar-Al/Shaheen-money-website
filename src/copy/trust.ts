import { defineCopy } from './define';

export const security = defineCopy({
  en: {
    meta: {
      title: 'Security: how Shaheen Money protects your account and data',
      description:
        'A secure digital dollar account. Licensing, how customer funds are held, what a digital dollar is, how to spot scams, and how to report a security issue.',
    },
    title: 'How we protect your *account* and your data',
    lead: 'Your digital dollar account is a secure account. Here is what we can tell you today, what to watch out for, and how to reach us about anything suspicious.',
    licensing: 'Licensing and regulation',
    funds: 'How customer funds are held',
    digitalDollar: 'What a digital dollar is',
    register: 'Check the public register',
    accountTitle: 'Protecting your account',
    account: [
      'Keep your phone locked with a PIN or biometrics.',
      'Never share your password or PIN with anyone, including someone who says they work for Shaheen Money.',
      'Only install the app from the App Store and Google Play links on shaheen.money.',
      'Our website is shaheen.money. Check the address before you sign in or download anything.',
    ],
    channelsTitle: 'Our official channels',
    channelsBody: 'If a message claims to be from Shaheen Money, check that it came from one of these.',
    scamTitle: 'Seen something suspicious?',
    scamBody:
      'If someone contacts you pretending to be Shaheen Money, do not reply and do not send money. Tell us through the contact page.',
    scamCta: 'Contact us',
    reportTitle: 'Report a security issue',
    reportBody: (email: string) =>
      `If you think you have found a vulnerability in our website or app, email ${email}. Our disclosure details are in security.txt.`,
    reportCta: 'Read security.txt',
    siteTitle: 'This website',
    site: [
      'Served only over HTTPS, with a strict Content Security Policy on every page.',
      'No advertising trackers and no cookies.',
      'Forms are checked on our server and rate-limited. Nothing you type is stored in your browser.',
    ],
  },
  ar: {
    meta: {
      title: 'الأمان: كيف تحمي شاهين موني حسابك وبياناتك',
      description:
        'حساب آمن بالدولار الرقمي. الترخيص، وكيفية حفظ أموال العملاء، وما هو الدولار الرقمي، وكيف تكتشف الاحتيال، وكيف تبلّغ عن مشكلة أمنية.',
    },
    title: 'كيف نحمي *حسابك* وبياناتك',
    lead: 'حسابك بالدولار الرقمي حساب آمن. هذا ما يمكننا إخبارك به اليوم، وما يجب الانتباه إليه، وكيف تتواصل معنا بشأن أي أمر مريب.',
    licensing: 'الترخيص والتنظيم',
    funds: 'كيف تُحفظ أموال العملاء',
    digitalDollar: 'ما هو الدولار الرقمي',
    register: 'تحقّق من السجل العام',
    accountTitle: 'حماية حسابك',
    account: [
      'أقفل هاتفك برقم سري أو بالبصمة.',
      'لا تشارك كلمة المرور أو الرقم السري مع أي شخص، حتى لو ادّعى أنه يعمل لدى شاهين موني.',
      'ثبّت التطبيق فقط من روابط App Store وGoogle Play الموجودة على shaheen.money.',
      'موقعنا هو shaheen.money. تحقّق من العنوان قبل تسجيل الدخول أو تنزيل أي شيء.',
    ],
    channelsTitle: 'قنواتنا الرسمية',
    channelsBody: 'إذا وصلتك رسالة تدّعي أنها من شاهين موني، تأكّد أنها جاءت من إحدى هذه القنوات.',
    scamTitle: 'لاحظت شيئاً مريباً؟',
    scamBody: 'إذا تواصل معك شخص ينتحل صفة شاهين موني، لا تردّ ولا ترسل أي مال. أخبرنا عبر صفحة التواصل.',
    scamCta: 'تواصل معنا',
    reportTitle: 'الإبلاغ عن مشكلة أمنية',
    reportBody: (email: string) =>
      `إذا اعتقدت أنك وجدت ثغرة في موقعنا أو تطبيقنا، راسلنا على ${email}. تفاصيل الإفصاح موجودة في ملف security.txt.`,
    reportCta: 'اقرأ ملف security.txt',
    siteTitle: 'هذا الموقع',
    site: [
      'يُقدَّم عبر HTTPS فقط، مع سياسة أمان محتوى (CSP) صارمة في كل صفحة.',
      'لا يستخدم أدوات تتبّع إعلانية ولا ملفات تعريف ارتباط.',
      'تُفحص النماذج على خوادمنا مع حدّ لعدد المحاولات، ولا يُحفظ شيء مما تكتبه في متصفحك.',
    ],
  },
});

export const about = defineCopy({
  en: {
    meta: {
      title: 'About Shaheen Money: a global dollar account',
      description:
        'Shaheen Money is one secure, global digital dollar account. Receive from abroad instantly and for free, cash out at a MoneyGram® near you, pay or send anywhere.',
    },
    title: 'Shaheen Money is your global dollar *account.*',
    lead:
      'Built around one thing: a secure, global digital dollar account. Receive money from abroad instantly and for free. Cash it out at a MoneyGram® near you. Pay or send anywhere, without borders, for free.',
    founder: {
      title: 'From our founder',
      photoAlt: 'Moataz Alobaid speaking to the camera in front of a building covered in Arabic calligraphy',
    },
    /* The founder's talk. The title and the quotes are his words as spoken;
       an ellipsis marks a cut. */
    talk: {
      title: 'Financial inclusion is a *right,* not a privilege.',
      from: 'Moataz Alobaid presenting Empowch at QUBIC Labs Demo Day, Spring 2025',
      quotes: [
        'I started Empowch two years ago to solve a problem I live every month, sending money to my family members back in Lebanon.',
        'My family members are all unbanked. I have five siblings. None of them have a bank account, only me.',
        'Before Empowch I spent seven years at the World Bank working on financial inclusion…',
        'Traditional remittances do not help empower recipients. They don’t help the unbanked to build financial identity, save, borrow, or even participate in the digital economy. It’s a one-way lifeline, not a bridge.',
      ],
      play: 'Play the talk',
      source: 'Plays from YouTube',
      videoTitle: 'Empowch at QUBIC Labs Demo Day, Spring 2025',
      posterAlt: 'Moataz Alobaid on stage beside a slide that reads Empowch, Empowering people’s pockets',
      closeAlt: 'Moataz Alobaid speaking into a microphone during the talk',
      pointAlt: 'Moataz Alobaid holding the microphone, making a point during the talk',
    },
    storyTitle: 'How we got here',
    chapters: [
      { name: 'Bankey', body: 'Our first venture, built to make everyday finance simpler through a digital-first experience.' },
      {
        name: 'Empowch',
        body: 'A company founded on inclusion: giving people and communities the tools to take part in the global economy.',
      },
      {
        name: 'Shaheen Money',
        body: 'As stablecoins and open payment networks matured, we set out to turn them into an account people can use every day.',
      },
    ],
    missionTitle: 'What we are building',
    mission: [
      'Not a wallet, and not another remittance app. One secure, global account in digital dollars, because everything in the world is priced in dollars. Everything we build revolves around it.',
      'We work in partnership with MoneyGram®, OwlPay and Stellar. We build on regulated partners and open payment rails, and the cash is collected at a MoneyGram® near you.',
      'We do not set out to replace existing financial institutions. We connect to them, between North America, Europe and the Middle East, so that moving money across a border is as ordinary as sending a message.',
    ],
    /* One value to each feather of the falcon. Which feather each one lights
       is set on the page (src/pages/[locale]/about.astro). */
    valuesTitle: 'Six feathers. *Six values.*',
    valuesLead: 'The falcon in our logo has six feathers. Each one stands for something we will not trade away.',
    values: [
      { title: 'Sovereignty', body: 'Your money is yours. We never hold it.' },
      { title: 'Affordability', body: 'No fee to receive, send or pay on Shaheen.' },
      { title: 'Speed', body: 'Sent now. Received now.' },
      { title: 'Security', body: 'Your code and your ID protect every cash pickup.' },
      { title: 'Accessibility', body: 'If you have a phone, you can start.' },
      { title: 'Borderless', body: 'Distance should not decide what your money can do.' },
    ],
    quote:
      'I founded Shaheen Money because I believe where someone is born should never determine the opportunities available to them. Our mission is to build financial infrastructure that connects people, communities and economies, not just accounts and transactions.',
    companyTitle: 'Company details',
    profileCta: 'Company profile (PDF)',
    contactCta: 'Contact us',
  },
  ar: {
    meta: {
      title: 'من نحن | شاهين موني، حساب عالمي بالدولار',
      description:
        'شاهين موني حساب واحد آمن وعالمي بالدولار الرقمي. استقبل من الخارج فوراً وبدون رسوم، واسحب كاش من MoneyGram®\u200e قريب منك، وادفع أو أرسل لأي مكان.',
    },
    title: 'شاهين موني حسابك العالمي *بالدولار.*',
    lead:
      'شاهين موني مبني حول شيء واحد: حساب آمن وعالمي بالدولار الرقمي. استقبل أموالك من الخارج فوراً وبدون رسوم. اسحبها نقداً من MoneyGram®\u200e قريب منك. ادفع أو أرسل لأي مكان، بدون حدود، وبدون رسوم.',
    founder: {
      title: 'كلمة المؤسس',
      photoAlt: 'مؤسس شاهين موني يتحدث إلى الكاميرا أمام مبنى تغطّيه خطوط عربية',
    },
    talk: {
      title: 'الشمول المالي *حق،* وليس امتيازاً.',
      from: 'من عرض المؤسس لشركة Empowch في QUBIC Labs Demo Day، ربيع 2025. الكلام مترجم عن الإنجليزية',
      quotes: [
        'أسّست Empowch قبل عامين لأحل مشكلة أعيشها كل شهر: إرسال الأموال إلى أفراد عائلتي في لبنان.',
        'أفراد عائلتي كلهم بلا حسابات مصرفية. لديّ خمسة إخوة وأخوات، ولا أحد منهم يملك حساباً مصرفياً، أنا وحدي.',
        'قبل Empowch أمضيت سبع سنوات في البنك الدولي أعمل على الشمول المالي…',
        'الحوالات التقليدية لا تساعد على تمكين المستلمين. ولا تساعد من لا يملكون حسابات مصرفية على بناء هوية مالية، ولا على الادخار أو الاقتراض، ولا حتى على المشاركة في الاقتصاد الرقمي. إنها شريان حياة في اتجاه واحد، وليست جسراً.',
      ],
      play: 'شغّل العرض',
      source: 'يُشغَّل من YouTube',
      videoTitle: 'عرض Empowch في QUBIC Labs Demo Day، ربيع 2025',
      posterAlt: 'مؤسس شاهين موني على المسرح بجانب شريحة عنوانها Empowch',
      closeAlt: 'مؤسس شاهين موني يتحدث في الميكروفون خلال العرض',
      pointAlt: 'مؤسس شاهين موني يمسك الميكروفون ويشرح نقطة خلال العرض',
    },
    storyTitle: 'كيف وصلنا إلى هنا',
    chapters: [
      { name: 'Bankey', body: 'مشروعنا الأول، هدفه تبسيط الخدمات المالية اليومية عبر تجربة رقمية أولاً.' },
      { name: 'Empowch', body: 'شركة قامت على الشمول المالي: تزويد الأفراد والمجتمعات بالأدوات التي تمكّنهم من المشاركة في الاقتصاد العالمي.' },
      { name: 'شاهين موني', body: 'مع نضوج العملات المستقرة وشبكات الدفع المفتوحة، انطلقنا لنحوّلها إلى حساب يستخدمه الناس كل يوم.' },
    ],
    missionTitle: 'ما الذي نبنيه',
    mission: [
      'لسنا محفظة، ولسنا تطبيق حوالات آخر. حساب واحد آمن وعالمي بالدولار الرقمي، لأن كل شيء في العالم مسعّر بالدولار. وكل ما نبنيه يتمحور حوله.',
      'نعمل بشراكة مع MoneyGram®\u200e و OwlPay و Stellar. نبني على شركاء مرخّصين وأنظمة دفع مفتوحة، ويُستلم المال نقداً من MoneyGram®\u200e قريب منك.',
      'لا نسعى إلى أن نحلّ محلّ المؤسسات المالية القائمة، بل نتصل بها، بين أمريكا الشمالية وأوروبا والشرق الأوسط، ليصبح انتقال المال عبر الحدود أمراً عادياً كإرسال رسالة.',
    ],
    valuesTitle: 'ست ريشات. *ست قيم.*',
    valuesLead: 'للصقر في شعارنا ست ريشات، وكل ريشة تمثّل قيمة لا نتنازل عنها.',
    values: [
      { title: 'السيادة', body: 'أموالك ملكك، ونحن لا نحتفظ بها أبداً.' },
      { title: 'الكلفة العادلة', body: 'لا رسوم على الاستقبال أو الإرسال أو الدفع على شاهين.' },
      { title: 'السرعة', body: 'تُرسَل الآن، وتصل الآن.' },
      { title: 'الأمان', body: 'رمزك وهويتك يحميان كل سحب نقدي.' },
      { title: 'سهولة الوصول', body: 'إذا كان لديك هاتف، يمكنك أن تبدأ.' },
      { title: 'بلا حدود', body: 'لا ينبغي أن تقرّر المسافة ما تستطيع أموالك فعله.' },
    ],
    quote:
      'أسّست شاهين موني لأنني أؤمن بأن مكان ولادة الإنسان يجب ألّا يحدّد الفرص المتاحة له. رسالتنا أن نبني بنية مالية تربط الناس والمجتمعات والاقتصادات، لا مجرد حسابات ومعاملات.',
    companyTitle: 'بيانات الشركة',
    profileCta: 'الملف التعريفي للشركة (PDF)',
    contactCta: 'تواصل معنا',
  },
});
