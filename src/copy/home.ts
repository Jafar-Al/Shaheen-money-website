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
 * free. "Instantly", "for free", "digital bank" and "without borders" are
 * written plainly. Cash-out is still never described as free:
 * src/data/facts.ts lists no fee for it. The promise is "without borders",
 * not "without limits": there is no "no limits" claim anywhere.
 *
 * One idea per section, a sentence or two each. Anything longer lives on
 * its own page (About, Business, Security).
 *
 * The sections marked (was …) carry the content of pages the site no longer
 * has. Their URLs still resolve (src/config/redirects.mjs).
 */
export const home = defineCopy({
  en: {
    meta: {
      title: 'Shaheen Money: a digital dollar account, without borders',
      description:
        'Your digital bank in dollars. Receive money from abroad instantly and for free, cash it out at a MoneyGram near you, and pay or send anywhere for free.',
    },
    hero: {
      title: ['A digital dollar account,', 'without borders.'],
      subtitle:
        'Your digital bank in dollars: one secure, global account. Receive money from abroad instantly and for free, cash it out at a MoneyGram near you, and pay or send anywhere for free.',
      /* The one call to action. The button still goes to the right
         store for the device; the account itself is opened in the app. */
      cta: 'Open your account',
      explore: 'How it works',
      evidence: {
        countries: (n: string) => `Live in ${n} countries`,
        minCashOut: (amount: string) => `Cash out from ${amount}`,
        connectors: (n: string) => `${n} Connectors`,
        noFxMargin: 'No hidden exchange-rate margin',
        /* Only shown while the fee schedule (facts.pricing.schedule) says so. */
        noFees: 'No fees to receive, pay or send',
      },
    },
    /* was /how-it-works */
    steps: {
      label: 'How it works',
      title: 'Four steps, *one account.*',
      lead: 'From money arriving from abroad to cash in your hand. You choose where to stop.',
      items: [
        { title: 'Receive', body: 'Money comes from family, a client or an employer abroad, instantly and for free, and shows in your balance.' },
        { title: 'Hold in dollars', body: 'Your account is held in digital dollars, not in your local currency. You decide when to use it.' },
        { title: 'Pay or send', body: 'Pay or send anywhere, without borders and for free, straight from the app.' },
        { title: 'Cash out', body: 'Ask for cash in the app and collect it at a MoneyGram location near you.', partner: 'moneygram' as const },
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
      badge: 'Cash pickup with MoneyGram',
      title: 'Your balance, *in cash.* Wherever you are.',
      lead:
        'Withdraw from your Shaheen account and collect the money in cash at a MoneyGram near you. Start in the app, pick it up at the counter.',
      steps: [
        { title: 'Choose cash pickup', body: 'in the Shaheen app and enter the amount.' },
        { title: 'Get your withdrawal code', body: 'the moment the transfer is sent.' },
        { title: 'Collect at MoneyGram', body: 'with your withdrawal code and ID.' },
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
        stages: ['Balance', 'Withdraw', 'Transfer', 'MoneyGram', 'Ready'],
      },
    },
    /* The "Powered by" strip's label: Stellar, MoneyGram, OwlPay. */
    partners: {
      label: 'Powered by',
    },
    /* was /cash-out. At home, cash is collected through MoneyGram; the
       Connector path lives under network.merchant and on the business page. */
    cashOut: {
      label: 'The last step',
      title: 'From the app to *cash in hand.*',
      lead: 'Request your cash directly in the Shaheen app, then collect it at a participating MoneyGram location near you.',
      /* The line that credits MoneyGram for the pickup. */
      powered: 'Cash pickup powered by MoneyGram',
      /* The accessible name of the Shaheen and MoneyGram seal. */
      handover: 'Shaheen and MoneyGram',
      steps: [
        { title: 'Request your cash', body: 'Choose the amount you want to withdraw directly from your Shaheen app.' },
        { title: 'Visit MoneyGram', body: 'Find a participating MoneyGram location near you.' },
        { title: 'Collect your cash', body: 'Show your withdrawal code and collect your money.' },
      ],
      minimum: (amount: string) => `The smallest cash-out is ${amount}.`,
    },
    /* was /pricing */
    cost: {
      label: 'What it costs',
      title: 'Zero commission *on Shaheen.*',
      lead: 'Receiving, paying and sending cost nothing.',
      benchmark: 'For reference, the global average cost of sending money is',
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
      title: 'Cities apart. *Connected* by Shaheen.',
      lead:
        'One secure, global account takes money from the city where someone earns to the town where their family lives. A MoneyGram location or a Connector near home hands it over as cash.',
      caption: 'Example corridors. Ask us about your country and we will tell you what is available today.',
      figures: (connectors: string, countries: string, month: string) =>
        `As of ${month}, ${connectors} active Connectors across ${countries} countries.`,
      coverageCta: 'Ask about your country',
      globeLabel: 'Globe showing example money corridors between cities',
      merchant: {
        label: 'For shop owners',
        title: 'Run a shop? Become a Connector.',
        body: 'Give your neighborhood a place to cash out, and earn on every transaction you handle.',
        commission: (pct: string) => `Earn ${pct} on every cash-out.`,
        cta: 'Become a Connector',
      },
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
      title: 'The things people ask us *most.*',
      stillTitle: 'Still need help?',
      stillCta: 'Contact us',
      items: [
        {
          q: 'What is Shaheen Money?',
          a: 'Your digital bank in dollars, on your phone: one secure, global digital dollar account. Receive money from abroad instantly and for free, cash it out at a MoneyGram near you, and pay or send anywhere for free.',
        },
        {
          q: 'What are digital dollars?',
          a: 'A balance held in US dollars in your Shaheen Money account, not in your local currency. It keeps its dollar value until you use it.',
          link: 'security' as const,
        },
        {
          q: 'How do I open an account?',
          a: 'Download the app from the App Store or Google Play using the links on this site, then open your account in the app. Only install it from those links.',
          link: 'getApp' as const,
        },
        {
          q: 'Which countries does Shaheen Money work in?',
          a: 'We are preparing a verified country list. Until it is published, ask us about your corridor and we will tell you what is available.',
          link: 'contact' as const,
        },
        {
          q: 'How do I become a Connector?',
          a: 'Apply online from the business page. Our team reviews every application and contacts you on the number you give us.',
          link: 'business' as const,
        },
        {
          q: 'Something went wrong with a transfer. What do I do?',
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
     * amount, the code, the stamp and the place in the toast are an example,
     * and the slip is stamped "Illustrative": it shows what the app does,
     * never what anyone holds. Keep every value here an example.
     */
    app: {
      collect: {
        brand: 'Shaheen',
        title: 'Cash withdrawal',
        at: 'At a MoneyGram near you',
        amount: '$200.00',
        codeLabel: 'Withdrawal code',
        code: '482 719',
        stamp: 'Collect your cash',
        note: 'MoneyGram checks your code and ID, then hands you the cash.',
        toastTitle: 'Cash collected',
        toastDetail: '$200.00 · Amman, Jordan',
      },
    },
    final: {
      /* The chapter label above the title: the app is where the account lives. */
      label: 'The app',
      title: 'Start now. Open your *account.*',
      lead: 'Receive from abroad instantly and for free, cash out at a MoneyGram near you, and pay or send anywhere for free.',
      steps: ['Download the app', 'Open your account', 'Receive money from abroad'],
      stepsLabel: 'Getting started',
    },
  },
  ar: {
    meta: {
      title: 'شاهين موني | حساب بالدولار الرقمي، بلا حدود',
      description:
        'بنكك الرقمي بالدولار. استقبل مصاريك من برّا فوراً وبدون رسوم، اسحبها كاش من MoneyGram قريب منك، وادفع أو ابعت لأي مكان بدون رسوم.',
    },
    hero: {
      title: ['حساب بالدولار الرقمي،', 'بلا حدود.'],
      subtitle:
        'بنكك الرقمي بالدولار: حساب واحد آمن وعالمي. استقبل مصاريك من برّا فوراً وبدون رسوم، اسحبها كاش من MoneyGram قريب منك، وادفع أو ابعت لأي مكان بدون رسوم.',
      cta: 'افتح حسابك',
      explore: 'كيف بيشتغل',
      evidence: {
        countries: (n: string) => `متوفر في ${n} دولة`,
        minCashOut: (amount: string) => `سحب كاش ابتداءً من ${amount}`,
        connectors: (n: string) => `${n} موصّل`,
        noFxMargin: 'بدون هامش مخفي على سعر الصرف',
        noFees: 'بدون رسوم على الاستقبال والدفع والإرسال',
      },
    },
    steps: {
      label: 'كيف بيشتغل',
      title: 'أربع خطوات، *حساب واحد.*',
      lead: 'من مصاري بتوصلك من برّا لكاش بإيدك، وإنت بتقرر وين بدك توقف.',
      items: [
        { title: 'استقبل', body: 'بتوصلك المصاري من أهلك أو عميل أو شغلك برّا، فوراً وبدون رسوم، وبتظهر برصيدك.' },
        { title: 'احتفظ بالدولار', body: 'حسابك بالدولار الرقمي، مش بعملتك المحلية، وإنت بتقرر إمتى تستخدمه.' },
        { title: 'ادفع أو ابعت', body: 'ادفع أو ابعت لأي مكان، بدون حدود وبدون رسوم، مباشرة من التطبيق.' },
        { title: 'اسحب كاش', body: 'اطلب الكاش من التطبيق واستلمه من فرع MoneyGram قريب منك.', partner: 'moneygram' as const },
      ],
      dollarTitle: 'شو يعني دولار رقمي؟',
    },
    film: {
      alt: 'فيديو مدته عشر ثوانٍ: فلوسك كاش بإيدك. استقبل من برّا، احتفظ فيها بالدولار، ادفع أو ابعت، واسحبها كاش.',
      play: 'شغّل الفيديو',
      pause: 'أوقف الفيديو',
    },
    pickup: {
      badge: 'سحب كاش مع MoneyGram',
      title: 'رصيدك *كاش،* وين ما كنت.',
      lead: 'اسحب من حسابك بشاهين واستلم المصاري كاش من MoneyGram قريب منك. بتبلّش من التطبيق، وبتستلم من الكاونتر.',
      steps: [
        { title: 'اختار السحب النقدي', body: 'من تطبيق شاهين، وحطّ المبلغ.' },
        { title: 'بيوصلك رمز السحب', body: 'أول ما تنبعت الحوالة.' },
        { title: 'استلم من MoneyGram', body: 'برمز السحب وهويتك.' },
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
        stages: ['الرصيد', 'السحب', 'التحويل', 'MoneyGram', 'جاهز'],
      },
    },
    partners: {
      label: 'بدعم من',
    },
    cashOut: {
      label: 'الخطوة الأخيرة',
      title: 'من التطبيق *لكاش بإيدك.*',
      lead: 'اطلب الكاش مباشرة من تطبيق شاهين، واستلمه من فرع MoneyGram مشارك قريب منك.',
      powered: 'السحب النقدي مدعوم من MoneyGram',
      handover: 'شاهين و MoneyGram',
      steps: [
        { title: 'اطلب الكاش', body: 'اختار المبلغ اللي بدك تسحبه مباشرة من تطبيق شاهين.' },
        { title: 'روح على MoneyGram', body: 'لاقي فرع MoneyGram مشارك قريب منك.' },
        { title: 'استلم كاشك', body: 'ورّي رمز السحب واستلم مصاريك.' },
      ],
      minimum: (amount: string) => `أقل مبلغ للسحب هو ${amount}.`,
    },
    cost: {
      label: 'الكلفة',
      title: 'صفر عمولة *على شاهين.*',
      lead: 'استقبال الأموال والدفع من رصيدك وإرسالها دون أي رسوم.',
      benchmark: 'للمقارنة، المتوسط العالمي لكلفة إرسال الأموال هو',
      scheduleTitle: 'ما نتقاضاه',
      scheduleNote: 'أي رسوم أخرى سنكتبها هنا، مع تاريخ بدء العمل بها، قبل أن تصلك.',
      item: 'البند',
      fee: 'الرسوم',
    },
    network: {
      label: 'الشبكة',
      title: 'مدن بعيدة، وشاهين *بيوصلها* ببعض.',
      lead:
        'حساب واحد آمن وعالمي بيوصّل المصاري من المدينة اللي حدا بيشتغل فيها للبلد اللي أهله عايشين فيه، وفرع MoneyGram أو موصّل قريب من البيت بيسلّمها كاش.',
      caption: 'أمثلة على مسارات التحويل. اسألنا عن بلدك ومنقلك شو المتاح اليوم.',
      figures: (connectors: string, countries: string, month: string) =>
        `حتى ${month}: ${connectors} موصّل فعّال في ${countries} دولة.`,
      coverageCta: 'اسأل عن بلدك',
      globeLabel: 'كرة أرضية عليها أمثلة لمسارات تحويل الأموال بين المدن',
      merchant: {
        label: 'لأصحاب المحلات',
        title: 'عندك محل؟ صير موصّل.',
        body: 'خلّي أهل حارتك يسحبوا مصاريهم عندك، واكسب من كل عملية بتنفّذها.',
        commission: (pct: string) => `اكسب ${pct} من كل عملية سحب.`,
        cta: 'صير موصّل',
      },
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
      title: 'أكتر إشي *بيسألونا* عنه.',
      stillTitle: 'لسّا بتحتاج مساعدة؟',
      stillCta: 'تواصل معنا',
      items: [
        {
          q: 'شو هو شاهين موني؟',
          a: 'بنكك الرقمي بالدولار على موبايلك: حساب واحد آمن وعالمي بالدولار الرقمي. استقبل المصاري من برّا فوراً وبدون رسوم، اسحبها كاش من MoneyGram قريب منك، وادفع أو ابعت لأي مكان بدون رسوم.',
        },
        {
          q: 'شو يعني دولار رقمي؟',
          a: 'رصيد محفوظ بالدولار الأمريكي في حساب شاهين موني، مش بعملتك المحلية، وبيحافظ على قيمته بالدولار لحد ما تستخدمه.',
          link: 'security' as const,
        },
        {
          q: 'كيف بفتح حساب؟',
          a: 'نزّل التطبيق من App Store أو Google Play عبر الروابط الموجودة بهالموقع، وافتح حسابك من التطبيق، ولا تثبّته إلا من هالروابط.',
          link: 'getApp' as const,
        },
        {
          q: 'بأي دول بيشتغل شاهين موني؟',
          a: 'عم نجهّز قائمة موثّقة بالدول. لحد ما تنشر، اسألنا عن بلدك ومنقلك شو المتاح.',
          link: 'contact' as const,
        },
        {
          q: 'كيف بصير موصّل؟',
          a: 'قدّم أونلاين من صفحة الأعمال. فريقنا بيراجع كل طلب وبيتواصل معك على الرقم اللي بتعطينا ياه.',
          link: 'business' as const,
        },
        {
          q: 'صارت مشكلة بتحويل. شو بعمل؟',
          a: 'تواصل معنا واختار «مساعدة في حسابي أو في تحويل»، واذكر الرقم المرجعي للعملية من التطبيق. لا تبعت أبداً كلمة السر أو الرقم السري.',
          link: 'contact' as const,
        },
        {
          q: 'كيف بلّغ عن مشكلة أمنية أو احتيال؟',
          a: 'بصفحة الأمان بتلاقي قنواتنا الرسمية وطريقة الإبلاغ عن ثغرة أو عن حدا منتحل صفتنا.',
          link: 'security' as const,
        },
      ],
    },
    app: {
      collect: {
        brand: 'شاهين',
        title: 'سحب نقدي',
        at: 'من MoneyGram قريب منك',
        amount: '$200.00',
        codeLabel: 'رمز السحب',
        code: '482 719',
        stamp: 'استلم كاشك',
        note: 'MoneyGram بيتأكد من الرمز وهويتك، وبعدين بيسلّمك الكاش.',
        toastTitle: 'تم استلام الكاش',
        toastDetail: '$200.00 · عمّان، الأردن',
      },
    },
    final: {
      label: 'التطبيق',
      title: 'ابدأ الآن. افتح *حسابك.*',
      lead: 'استقبل من برّا فوراً وبدون رسوم، اسحب كاش من MoneyGram قريب منك، وادفع أو ابعت لأي مكان بدون رسوم.',
      steps: ['حمّل التطبيق', 'افتح حسابك', 'استقبل مصاري من برّا'],
      stepsLabel: 'كيف تبدأ',
    },
  },
});
