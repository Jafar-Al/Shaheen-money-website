import { defineCopy } from './define';

/**
 * The homepage is short on purpose. It serves two visitors and never makes
 * the first one scroll past anything to leave:
 *
 *  1. the one who came to open an account: the falcon, one slogan and one
 *     button that knows the device and takes them to the right store, all
 *     inside the first screen;
 *  2. the one who wants to understand first, in the order they ask: how it
 *     works (with the 10-second film), how money goes in and comes out and
 *     where, what it costs, and the questions people ask before they open an
 *     account.
 *
 * Shaheen Money is a global wallet and peer-to-peer payment network. It
 * offers a global dollar account. The three things it does, in this order: receive from abroad instantly and for free,
 * cash out at a MoneyGram near you, pay or send anywhere, without borders, for
 * free. "Instantly", "for free" and "without borders" are written
 * plainly. Shaheen is never called a bank. Cash-out is never described as free:
 * the pickup partner charges its own fee, and the page says so. The promise is "without borders",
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
      title: 'Shaheen Money: a global wallet and peer-to-peer payment network',
      description:
        'Shaheen Money is a global wallet and peer-to-peer payment network. Receive money from abroad instantly and for free, cash it out at a MoneyGram® near you, and pay or send anywhere for free.',
    },
    hero: {
      title: ['A global wallet', 'and peer-to-peer', 'payment network.'],
      /* The one-paragraph summary, for the company profile and the pitch deck. */
      subtitle:
        'Shaheen Money offers you a global dollar account: a wallet address on Stellar, with stablecoins (USDC) for payment. Receive money from abroad instantly and for free, cash it out at a MoneyGram® near you, and pay or send anywhere for free.',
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
        { title: 'Cash out', body: 'Ask for cash in the app, then collect it at a MoneyGram® location near you with your withdrawal code and ID.', partner: 'moneygram' as const },
      ],
    },
    /* The 10-second film beside the steps (public/media/shaheen-money-film.mp4). */
    film: {
      alt: 'A ten-second film: your money as cash in your hand. Receive from abroad, hold it in dollars, pay or send, take it out as cash.',
      play: 'Play the film',
      pause: 'Pause the film',
    },
    /* The "Powered by" strip's label: Stellar, MoneyGram, OwlPay. It stays
       in English on the Arabic pages too. */
    partners: {
      label: 'Powered by',
    },
    /* was /cash-out and /coverage. The ways themselves, and where each one
       works, are facts (facts.moneyWays). */
    ways: {
      label: 'In and out',
      title: 'Add money. Cash out. *Your way.*',
      lead: 'Cash, a card, a bank transfer or USDC. Pick the one that suits you.',
      add: 'Add money',
      out: 'Cash out',
      /* To MoneyGram's own live list, on its Ramps page (partnerLinks). */
      countriesCta: 'See available countries on MoneyGram®',
    },
    /* was /pricing */
    cost: {
      label: 'What it costs',
      title: 'Send $200. *They get $200.*',
      lead: 'Receiving, sending and paying on Shaheen cost nothing. If you pick up cash, our pickup partner charges its own fee.',
      /* The two bars under the title: the same $200, sent both ways. The
         amounts are worked out from the sourced figures in Cost.astro. */
      average: 'World average cost',
      shaheen: 'Shaheen to Shaheen',
      scheduleTitle: 'The fees',
      /* The list is four lines long. With this sentence, the page promises
         where any new charge of ours will appear; partners set their own. */
      scheduleNote: 'Any other Shaheen charge will be listed here, with the date it applies from, before it reaches you.',
      item: 'Item',
      fee: 'Fee',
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
          a: 'Cash goes in and out through MoneyGram®, so it depends on the country: its Ramps page keeps a live list, and marks the countries that offer both. Adding money by card or bank transfer works in the United States only, for now. Cashing out to a card or a bank account works worldwide, and USDC works both ways. For anything else about your country, contact us.',
          link: 'countries' as const,
        },
        {
          q: 'What is Shaheen Money?',
          a: 'A global wallet and peer-to-peer payment network, on your phone. It offers you a global dollar account: a wallet address on Stellar, with stablecoins (USDC) for payment. Receive money from abroad instantly and for free, cash it out at a MoneyGram® near you, and pay or send anywhere for free.',
        },
        {
          q: 'How do I open an account?',
          a: 'Download the app from the App Store or Google Play using the links on this site, then open your account in the app. Only install it from those links.',
          link: 'getApp' as const,
        },
        {
          q: 'What if something goes wrong with a transfer?',
          a: 'Contact us and choose “My account, the app or a cash-out”. Include the transaction reference from the app. Never send your password or PIN.',
          link: 'contact' as const,
        },
        {
          q: 'How do I report a security issue or a scam?',
          a: 'Our security page lists our official channels and how to report a vulnerability or someone pretending to be us.',
          link: 'security' as const,
        },
      ],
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
      title: 'شاهين موني | محفظة عالمية وشبكة دفع بين الأشخاص',
      description:
        'شاهين موني محفظة عالمية وشبكة دفع بين الأشخاص. استقبل أموالك من برّا فوراً وبدون رسوم، اسحبها كاش من MoneyGram®\u200e قريب منك، وادفع أو ابعت لأي مكان بدون رسوم.',
    },
    hero: {
      title: ['محفظة عالمية', 'وشبكة دفع', 'بين الأشخاص.'],
      subtitle:
        'شاهين موني بيقدّملك حساب عالمي بالدولار: عنوان محفظة على شبكة Stellar مع العملات المستقرة (USDC) للدفع. استقبل أموالك من برّا فوراً وبدون رسوم، اسحبها كاش من MoneyGram®\u200e قريب منك، وادفع أو ابعت لأي مكان بدون رسوم.',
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
        { title: 'اسحب كاش', body: 'اطلب الكاش من التطبيق، واستلمه من فرع MoneyGram®\u200e قريب منك برمز السحب وهويتك.', partner: 'moneygram' as const },
      ],
    },
    film: {
      alt: 'فيديو مدته عشر ثوانٍ: فلوسك كاش بإيدك. استقبل من برّا، احتفظ فيها بالدولار، ادفع أو ابعت، واسحبها كاش.',
      play: 'شغّل الفيديو',
      pause: 'أوقف الفيديو',
    },
    partners: {
      label: 'Powered by',
    },
    ways: {
      label: 'إيداع وسحب',
      title: 'اشحن رصيدك واسحبه *على طريقتك.*',
      lead: 'كاش، بطاقة، تحويل بنكي أو USDC. اختار الطريقة اللي بتناسبك.',
      add: 'إيداع',
      out: 'سحب',
      countriesCta: 'الدول المتاحة على موقع MoneyGram®\u200e',
    },
    cost: {
      label: 'الكلفة',
      title: 'أرسل \u200e$200. *تصل \u200e$200.*',
      lead: 'استقبال الأموال على شاهين وإرسالها والدفع من رصيدك دون أي رسوم. وإذا استلمت المبلغ كاش، يتقاضى شريك السحب رسومه الخاصة.',
      average: 'متوسط الكلفة عالمياً',
      shaheen: 'من شاهين إلى شاهين',
      scheduleTitle: 'الرسوم',
      scheduleNote: 'أي رسوم أخرى من شاهين سنكتبها هنا، مع تاريخ بدء العمل بها، قبل أن تصلك.',
      item: 'البند',
      fee: 'الرسوم',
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
          a: 'إيداع الكاش وسحبه بيتم عن طريق MoneyGram®\u200e، فالمتاح بيختلف من دولة لدولة: بصفحة Ramps عندهم في قائمة مباشرة بالدول، وعليها علامة على الدول اللي فيها إيداع وسحب. الإيداع بالبطاقة أو بتحويل بنكي شغّال حالياً بالولايات المتحدة بس. أما السحب على البطاقة أو على الحساب البنكي فشغّال بكل العالم، و USDC شغّال بالاتجاهين. وأي سؤال تاني عن بلدك، تواصل معنا.',
          link: 'countries' as const,
        },
        {
          q: 'شو هو شاهين موني؟',
          a: 'محفظة عالمية وشبكة دفع بين الأشخاص، على موبايلك. بيقدّملك حساب عالمي بالدولار: عنوان محفظة على شبكة Stellar مع العملات المستقرة (USDC) للدفع. استقبل الأموال من برّا فوراً وبدون رسوم، اسحبها كاش من MoneyGram®\u200e قريب منك، وادفع أو ابعت لأي مكان بدون رسوم.',
        },
        {
          q: 'كيف بفتح حساب؟',
          a: 'نزّل التطبيق من App Store أو Google Play عبر الروابط الموجودة بهالموقع، وافتح حسابك من التطبيق، ولا تثبّته إلا من هالروابط.',
          link: 'getApp' as const,
        },
        {
          q: 'شو لو صارت مشكلة بتحويل؟',
          a: 'تواصل معنا واختار «حسابي أو التطبيق أو سحب كاش»، واذكر الرقم المرجعي للعملية من التطبيق. لا تبعت أبداً كلمة السر أو الرقم السري.',
          link: 'contact' as const,
        },
        {
          q: 'كيف ببلّغ عن مشكلة أمنية أو احتيال؟',
          a: 'بصفحة الأمان بتلاقي قنواتنا الرسمية وطريقة الإبلاغ عن ثغرة أو عن حدا منتحل صفتنا.',
          link: 'security' as const,
        },
      ],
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
