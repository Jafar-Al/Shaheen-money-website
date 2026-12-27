import { defineCopy } from './define';

/**
 * The homepage is short on purpose. It serves two visitors and never makes
 * the first one scroll past anything to leave:
 *
 *  1. the one who came to open an account: the falcon, one slogan and one
 *     button that knows the device and takes them to the right store, all
 *     inside the first screen;
 *  2. the one who wants to understand first, in the order they ask: how it
 *     works (with the 10-second film and the MoneyGram cash pickup), where the
 *     cash comes from, what it costs, where it works, and the questions we are
 *     asked most.
 *
 * Everything centres on one product: the digital dollar account. The three
 * things it does, in this order: receive from abroad instantly and for free,
 * cash out at a MoneyGram near you, pay or send anywhere, without borders, for
 * free. "Instantly", "for free" and "without borders" are written
 * plainly. Shaheen is an account, never called a bank. Cash-out is still never described as free:
 * src/data/facts.ts lists no fee for it. The promise is "without borders",
 * not "without limits": there is no "no limits" claim anywhere.
 *
 * One idea per section, a sentence or two each. Anything longer lives on
 * its own page (About, Security).
 *
 * The sections marked (was …) carry the content of pages the site no longer
 * has. Their URLs still resolve (src/config/redirects.mjs).
 */
export const home = defineCopy({
  en: {
    meta: {
      title: 'Shaheen Money: a digital dollar account, without borders',
      description:
        'One secure, global account in digital dollars. Receive money from abroad instantly and for free, cash it out at a MoneyGram® near you, and pay or send anywhere for free.',
    },
    hero: {
      title: ['A digital dollar account,', 'without borders.'],
      /* The one-paragraph summary, for the company profile and the pitch deck. */
      subtitle:
        'One secure, global account in digital dollars. Receive money from abroad instantly and for free, cash it out at a MoneyGram® near you, and pay or send anywhere for free.',
      /* What the account does, three sentences in this order, set as one
         run of text under the headline. The *marked* words are set brighter. */
      points: ['Receive *global payments instantly.*', 'Cash out *locally with MoneyGram®.*', 'Send money *across borders for free.*'],
      /* The one call to action. The button still goes to the right
         store for the device; the account itself is opened in the app. */
      cta: 'Open your free account today',
      explore: 'How it works',
      evidence: {
        countries: (n: string) => `Live in ${n} countries`,
        minCashOut: (amount: string) => `Cash out from ${amount}`,
        noFxMargin: 'No hidden exchange-rate margin',
        /* Only shown while the fee schedule (facts.pricing.schedule) says so. */
        noFees: 'No fees to receive, pay or send',
      },
    },
    /* was /how-it-works */
    steps: {
      label: 'How it works',
      title: 'Four steps, *one app.*',
      lead: 'Dollars on your phone, cash in your hand. You choose where to stop.',
      items: [
        { title: 'Receive', body: 'Money comes from family, a client or an employer abroad, instantly and for free, and shows in your balance.' },
        { title: 'Hold in dollars', body: 'Your account is held in digital dollars, not in your local currency. You decide when to use it.' },
        { title: 'Pay or send', body: 'Pay or send anywhere, without borders and for free, straight from the app.' },
        { title: 'Cash out', body: 'Ask for cash in the app and collect it at a MoneyGram® location near you.', partner: 'moneygram' as const },
      ],
      dollarTitle: 'What is a digital dollar?',
    },
    /* The 10-second film beside the steps (public/media/shaheen-money-film.mp4). */
    film: {
      alt: 'A ten-second film: your money as cash in your hand. Receive from abroad, hold it in dollars, pay or send, take it out as cash.',
      play: 'Play the film',
      pause: 'Pause the film',
    },
    /**
     * The Night MoneyGram flow inside "How it works": three
     * steps beside a panel that walks one cash pickup from balance to
     * counter. Each step reads as one sentence, title then body. The panel's
     * amount, code and stage names are an example; the cash is never called
     * free here.
     */
    pickup: {
      badge: 'Cash pickup with MoneyGram®',
      title: 'Your balance, *in cash.* Wherever you are.',
      lead:
        'Withdraw from your Shaheen account and collect the money in cash at a MoneyGram® near you. Start in the app, pick it up at the counter.',
      steps: [
        { title: 'Choose cash pickup', body: 'in the Shaheen app and enter the amount.' },
        { title: 'Get your withdrawal code', body: 'the moment the transfer is sent.' },
        { title: 'Collect at MoneyGram®', body: 'with your withdrawal code and ID.' },
      ],
      panel: {
        label: 'How a cash pickup moves, step by step',
        brand: 'Shaheen',
        account: 'Account',
        available: 'Available balance',
        amount: '$200.00',
        location: 'Cash pickup location',
        codeLabel: 'Withdrawal code',
        code: '482 719',
        waiting: 'Waiting for transfer',
        ready: 'Ready to collect',
        stages: ['Balance', 'Withdraw', 'Transfer', 'MoneyGram®', 'Ready'],
      },
    },
    /* The "Powered by" strip's label: Stellar, MoneyGram, OwlPay. It stays
       in English on the Arabic pages too. */
    partners: {
      label: 'Powered by',
    },
    /* was /cash-out. Cash is always collected at a MoneyGram location. */
    cashOut: {
      label: 'The last step',
      title: 'From the app to *cash in hand.*',
      lead: 'Request your cash directly in the Shaheen app, then collect it at a participating MoneyGram® location near you.',
      /* The line that credits MoneyGram for the pickup. */
      powered: 'Cash pickup powered by MoneyGram®',
      /* The accessible name of the Shaheen and MoneyGram seal. */
      handover: 'Shaheen and MoneyGram®',
      steps: [
        { title: 'Request your cash', body: 'Choose the amount you want to withdraw directly from your Shaheen app.' },
        { title: 'Visit MoneyGram®', body: 'Find a participating MoneyGram® location near you.' },
        { title: 'Collect your cash', body: 'Show your withdrawal code and collect your money.' },
      ],
      minimum: (amount: string) => `The smallest cash-out is ${amount}.`,
    },
    /* was /pricing */
    cost: {
      label: 'What it costs',
      title: 'Send $200. *They get $200.*',
      lead: 'Receiving, paying and sending on Shaheen cost nothing.',
      /* The two bars under the title: the same $200, sent both ways. The
         amounts are worked out from the sourced figures in Cost.astro. */
      average: 'World average cost',
      shaheen: 'Shaheen to Shaheen',
      scheduleTitle: 'What we charge',
      /* The list is three lines long and every line says nothing. Without
         this sentence a reader could take it for the whole schedule; with
         it, the page promises where the rest will appear. */
      scheduleNote: 'Any other charge will be listed here, with the date it applies from, before it reaches you.',
      item: 'Item',
      fee: 'Fee',
    },
    network: {
      label: 'The network',
      title: 'Money without *borders.*',
      lead:
        'One secure, global account connects the city where you earn to the town where your family lives. Money moves between them instantly and with no fees.',
      points: [
        { title: 'Send', body: 'Send dollars to anyone with Shaheen Money, instantly and with no fees.' },
        { title: 'Receive', body: 'Money from abroad lands in your digital dollar account, free to receive.' },
        { title: 'Cash in, cash out', body: 'MoneyGram® supports both: add cash or collect it at a participating location, where the service is available.' },
      ],
      /* To MoneyGram's own live list, on its Ramps page (partnerLinks). */
      countriesCta: 'See available countries on MoneyGram®',
      figures: (countries: string, month: string) => `As of ${month}, live in ${countries} countries.`,
      globeLabel: 'Globe showing cities connected by Shaheen Money',
    },
    proof: {
      label: 'In their words',
      title: 'People who use Shaheen Money.',
      ratingsTitle: 'App store ratings',
      pressTitle: 'In the press',
      securityCta: 'How we keep your money safe',
    },
    /* was /help */
    faq: {
      label: 'Questions',
      title: 'Before you open an *account.*',
      stillTitle: 'Still need help?',
      stillCta: 'Contact us',
      items: [
        {
          q: 'Who holds my money?',
          a: 'You do. Your balance sits in your own account on your phone, under your own control. Shaheen Money never holds it.',
          link: 'security' as const,
        },
        {
          q: 'What is a digital dollar?',
          a: 'A digital version of the US dollar, designed to stay worth one dollar. Technically it is a stablecoin, issued by a third party and not by Shaheen Money. It is not a deposit and is not insured by the FDIC. Your balance stays in dollars, not in your local currency.',
          link: 'security' as const,
        },
        {
          q: 'Does it work in my country?',
          a: 'Cash-in and cash-out run on MoneyGram®, so they depend on the country. MoneyGram® keeps a live list of the countries on its Ramps page, and marks the ones that offer both. For anything else about your country, contact us.',
          link: 'countries' as const,
        },
        {
          q: 'What is Shaheen Money?',
          a: 'One secure, global digital dollar account, on your phone. Receive money from abroad instantly and for free, cash it out at a MoneyGram® near you, and pay or send anywhere for free.',
        },
        {
          q: 'How do I open an account?',
          a: 'Download the app from the App Store or Google Play using the links on this site, then open your account in the app. Only install it from those links.',
          link: 'getApp' as const,
        },
        {
          q: 'What if something goes wrong with a transfer?',
          a: 'Contact us and choose “Help with my account or a transfer”. Include the transaction reference from the app. Never send your password or PIN.',
          link: 'contact' as const,
        },
        {
          q: 'How do I report a security issue or a scam?',
          a: 'Our security page lists our official channels and how to report a vulnerability or someone pretending to be us.',
          link: 'security' as const,
        },
      ],
    },
    /**
     * The cash-pickup slip on the Cash out section: a withdrawal at a
     * MoneyGram location. The screens follow the app's screenshots; the
     * amount, the code, the stamp and the place in the toast are an example:
     * it shows what the app does, never what anyone holds. Keep every value
     * here an example.
     */
    app: {
      collect: {
        brand: 'Shaheen',
        title: 'Cash withdrawal',
        at: 'At a MoneyGram® near you',
        amount: '$200.00',
        codeLabel: 'Withdrawal code',
        code: '482 719',
        stamp: 'Collect your cash',
        note: 'MoneyGram® checks your code and ID, then hands you the cash.',
        toastTitle: 'Cash collected',
        toastDetail: '$200.00 · Amman, Jordan',
      },
    },
    final: {
      /* The chapter label above the title: the app is where the account lives. */
      label: 'The app',
      title: 'Start now. Open your *account.*',
      lead: 'Receive from abroad instantly and for free, cash out at a MoneyGram® near you, and pay or send anywhere for free.',
      steps: ['Download the app', 'Open your account', 'Receive money from abroad'],
      stepsLabel: 'Getting started',
    },
  },
  ar: {
    meta: {
      title: 'شاهين موني | حساب بالدولار الرقمي، بلا حدود',
      description:
        'حساب واحد آمن وعالمي بالدولار الرقمي. استقبل أموالك من برّا فوراً وبدون رسوم، اسحبها كاش من MoneyGram®\u200e قريب منك، وادفع أو ابعت لأي مكان بدون رسوم.',
    },
    hero: {
      title: ['حساب بالدولار الرقمي،', 'بلا حدود.'],
      subtitle:
        'حساب واحد آمن وعالمي بالدولار الرقمي. استقبل أموالك من برّا فوراً وبدون رسوم، اسحبها كاش من MoneyGram®\u200e قريب منك، وادفع أو ابعت لأي مكان بدون رسوم.',
      points: ['استقبل *دفعات من كل العالم فوراً.*', 'اسحب كاش *محلياً مع MoneyGram®\u200e.*', 'أرسل الأموال *عبر الحدود بلا رسوم.*'],
      cta: 'افتح حسابك المجاني اليوم',
      explore: 'كيف بيشتغل',
      evidence: {
        countries: (n: string) => `متوفر في ${n} دولة`,
        minCashOut: (amount: string) => `سحب كاش ابتداءً من ${amount}`,
        noFxMargin: 'بدون هامش مخفي على سعر الصرف',
        noFees: 'بدون رسوم على الاستقبال والدفع والإرسال',
      },
    },
    steps: {
      label: 'كيف بيشتغل',
      title: 'أربع خطوات، *تطبيق واحد.*',
      lead: 'دولارات على موبايلك، وكاش بإيدك. وإنت بتقرر وين بدك توقف.',
      items: [
        { title: 'استقبل', body: 'بتوصلك الأموال من أهلك أو عميل أو شغلك برّا، فوراً وبدون رسوم، وبتظهر برصيدك.' },
        { title: 'احتفظ بالدولار', body: 'حسابك بالدولار الرقمي، مش بعملتك المحلية، وإنت بتقرر إمتى تستخدمه.' },
        { title: 'ادفع أو ابعت', body: 'ادفع أو ابعت لأي مكان، بدون حدود وبدون رسوم، مباشرة من التطبيق.' },
        { title: 'اسحب كاش', body: 'اطلب الكاش من التطبيق واستلمه من فرع MoneyGram®\u200e قريب منك.', partner: 'moneygram' as const },
      ],
      dollarTitle: 'شو يعني دولار رقمي؟',
    },
    film: {
      alt: 'فيديو مدته عشر ثوانٍ: فلوسك كاش بإيدك. استقبل من برّا، احتفظ فيها بالدولار، ادفع أو ابعت، واسحبها كاش.',
      play: 'شغّل الفيديو',
      pause: 'أوقف الفيديو',
    },
    pickup: {
      badge: 'سحب كاش مع MoneyGram®\u200e',
      title: 'رصيدك *كاش،* وين ما كنت.',
      lead: 'اسحب من حسابك بشاهين واستلم الأموال كاش من MoneyGram®\u200e قريب منك. بتبلّش من التطبيق، وبتستلم من الكاونتر.',
      steps: [
        { title: 'اختار السحب النقدي', body: 'من تطبيق شاهين، وحطّ المبلغ.' },
        { title: 'بيوصلك رمز السحب', body: 'أول ما تنبعت الحوالة.' },
        { title: 'استلم من MoneyGram®\u200e', body: 'برمز السحب وهويتك.' },
      ],
      panel: {
        label: 'كيف بيمشي السحب النقدي، خطوة بخطوة',
        brand: 'شاهين',
        account: 'حساب',
        available: 'الرصيد المتاح',
        amount: '$200.00',
        location: 'نقطة استلام الكاش',
        codeLabel: 'رمز السحب',
        code: '482 719',
        waiting: 'بانتظار الحوالة',
        ready: 'جاهز للاستلام',
        stages: ['الرصيد', 'السحب', 'التحويل', 'MoneyGram®\u200e', 'جاهز'],
      },
    },
    partners: {
      label: 'Powered by',
    },
    cashOut: {
      label: 'الخطوة الأخيرة',
      title: 'من التطبيق *لكاش بإيدك.*',
      lead: 'اطلب الكاش مباشرة من تطبيق شاهين، واستلمه من فرع MoneyGram®\u200e مشارك قريب منك.',
      powered: 'السحب النقدي مدعوم من MoneyGram®\u200e',
      handover: 'شاهين و MoneyGram®\u200e',
      steps: [
        { title: 'اطلب الكاش', body: 'اختار المبلغ اللي بدك تسحبه مباشرة من تطبيق شاهين.' },
        { title: 'روح على MoneyGram®\u200e', body: 'لاقي فرع MoneyGram®\u200e مشارك قريب منك.' },
        { title: 'استلم كاشك', body: 'ورّي رمز السحب واستلم أموالك.' },
      ],
      minimum: (amount: string) => `أقل مبلغ للسحب هو ${amount}.`,
    },
    cost: {
      label: 'الكلفة',
      title: 'أرسل \u200e$200. *تصل \u200e$200.*',
      lead: 'استقبال الأموال على شاهين والدفع من رصيدك وإرسالها دون أي رسوم.',
      average: 'متوسط الكلفة عالمياً',
      shaheen: 'من شاهين إلى شاهين',
      scheduleTitle: 'ما نتقاضاه',
      scheduleNote: 'أي رسوم أخرى سنكتبها هنا، مع تاريخ بدء العمل بها، قبل أن تصلك.',
      item: 'البند',
      fee: 'الرسوم',
    },
    network: {
      label: 'الشبكة',
      title: 'أموال بلا *حدود.*',
      lead:
        'حساب واحد آمن وعالمي يصل المدينة التي تعمل فيها بالمدينة التي تعيش فيها عائلتك، وتنتقل الأموال بينهما فوراً وبلا رسوم.',
      points: [
        { title: 'أرسل', body: 'أرسل الدولارات إلى أي شخص لديه شاهين موني، فوراً وبلا رسوم.' },
        { title: 'استلم', body: 'تصل الأموال من الخارج إلى حسابك بالدولار الرقمي، واستلامها مجاني.' },
        { title: 'أودع واسحب نقداً', body: 'تدعم MoneyGram®\u200e الاثنين: أودع النقد أو استلمه من فرع مشارك، حيث تتوفر الخدمة.' },
      ],
      countriesCta: 'الدول المتاحة على موقع MoneyGram®\u200e',
      figures: (countries: string, month: string) => `حتى ${month}: متوفر في ${countries} دولة.`,
      globeLabel: 'كرة أرضية عليها مدن يوصلها شاهين موني ببعض',
    },
    proof: {
      label: 'بكلماتهم',
      title: 'ناس بتستخدم شاهين موني.',
      ratingsTitle: 'تقييمات متاجر التطبيقات',
      pressTitle: 'في الإعلام',
      securityCta: 'كيف منحمي فلوسك',
    },
    faq: {
      label: 'أسئلة',
      title: 'قبل ما *تفتح حسابك.*',
      stillTitle: 'لسّا بتحتاج مساعدة؟',
      stillCta: 'تواصل معنا',
      items: [
        {
          q: 'مين بيحتفظ بأموالي؟',
          a: 'إنت. رصيدك بحسابك الخاص على موبايلك وتحت سيطرتك، وشاهين موني ما بتحتفظ فيه أبداً.',
          link: 'security' as const,
        },
        {
          q: 'شو يعني دولار رقمي؟',
          a: 'نسخة رقمية من الدولار الأمريكي، مصمّمة لتبقى قيمتها دولار واحد. تقنياً هو عملة رقمية مستقرة، بتصدرها جهة ثالثة مش شاهين موني. وهو مش وديعة، ومش مؤمَّن عليه من المؤسسة الأمريكية للتأمين على الودائع (FDIC). ورصيدك بيضل بالدولار، مش بعملتك المحلية.',
          link: 'security' as const,
        },
        {
          q: 'بيشتغل ببلدي؟',
          a: 'إيداع الكاش وسحبه بيتم عن طريق MoneyGram®\u200e، فالمتاح بيختلف من دولة لدولة. بصفحة Ramps عند MoneyGram®\u200e في قائمة مباشرة بالدول، وعليها علامة على الدول اللي فيها إيداع وسحب. وأي سؤال تاني عن بلدك، تواصل معنا.',
          link: 'countries' as const,
        },
        {
          q: 'شو هو شاهين موني؟',
          a: 'حساب واحد آمن وعالمي بالدولار الرقمي على موبايلك. استقبل الأموال من برّا فوراً وبدون رسوم، اسحبها كاش من MoneyGram®\u200e قريب منك، وادفع أو ابعت لأي مكان بدون رسوم.',
        },
        {
          q: 'كيف بفتح حساب؟',
          a: 'نزّل التطبيق من App Store أو Google Play عبر الروابط الموجودة بهالموقع، وافتح حسابك من التطبيق، ولا تثبّته إلا من هالروابط.',
          link: 'getApp' as const,
        },
        {
          q: 'شو لو صارت مشكلة بتحويل؟',
          a: 'تواصل معنا واختار «مساعدة في حسابي أو في تحويل»، واذكر الرقم المرجعي للعملية من التطبيق. لا تبعت أبداً كلمة السر أو الرقم السري.',
          link: 'contact' as const,
        },
        {
          q: 'كيف ببلّغ عن مشكلة أمنية أو احتيال؟',
          a: 'بصفحة الأمان بتلاقي قنواتنا الرسمية وطريقة الإبلاغ عن ثغرة أو عن حدا منتحل صفتنا.',
          link: 'security' as const,
        },
      ],
    },
    app: {
      collect: {
        brand: 'شاهين',
        title: 'سحب نقدي',
        at: 'من MoneyGram®\u200e قريب منك',
        amount: '$200.00',
        codeLabel: 'رمز السحب',
        code: '482 719',
        stamp: 'استلم كاشك',
        note: 'MoneyGram®\u200e بيتأكد من الرمز وهويتك، وبعدين بيسلّمك الكاش.',
        toastTitle: 'تم استلام الكاش',
        toastDetail: '$200.00 · عمّان، الأردن',
      },
    },
    final: {
      label: 'التطبيق',
      title: 'ابدأ الآن. افتح *حسابك.*',
      lead: 'استقبل من برّا فوراً وبدون رسوم، اسحب كاش من MoneyGram®\u200e قريب منك، وادفع أو ابعت لأي مكان بدون رسوم.',
      steps: ['حمّل التطبيق', 'افتح حسابك', 'استقبل أموال من برّا'],
      stepsLabel: 'كيف تبدأ',
    },
  },
});
