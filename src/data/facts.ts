/**
 * COMPANY FACTS — the only place claims about Shaheen Money live.
 *
 * Rules:
 *   · Every number is `Sourced` — value + where it comes from + as-of date.
 *   · Anything left `null` or empty is simply not rendered in production.
 *     Sections that depend on it disappear rather than show a placeholder.
 *   · Preview builds (PUBLIC_SHOW_CONTENT_GAPS=true, and `npm run dev`) show a
 *     dashed "content needed" marker in each empty slot instead.
 *   · `npm run check:launch` lists every empty slot and fails until the
 *     launch-critical ones are filled.
 *
 * Nothing here may be estimated. If a figure cannot be sourced, leave it out.
 * Legal, licensing and pricing entries should be changed with two-person
 * review.
 */
import type {
  CoverageEntry,
  FeeRow,
  Licence,
  Localized,
  MoneyWay,
  Person,
  PressItem,
  PricingComparison,
  Rating,
  Sourced,
  Testimonial,
} from './types';

export interface Facts {
  company: {
    legalName: string | null;
    registrationNumber: string | null;
    registeredAddress: Localized | null;
    jurisdiction: Localized | null;
    /**
     * Where the company can be reached, as published on its own channels.
     * Not the registered address (that is a separate, legal fact above).
     */
    office: Sourced<{ address: string; phone: string }> | null;
  };
  /** Money-transmission / e-money licences or registrations. */
  licences: Licence[];
  /** How customer funds are held, e.g. "held 1:1 in segregated accounts at …". */
  safeguarding: Sourced<Localized> | null;
  /** What a "digital dollar" balance is and what backs it. */
  digitalDollar: Sourced<Localized> | null;
  ratings: { ios: Sourced<Rating> | null; android: Sourced<Rating> | null };
  network: {
    countries: Sourced<number> | null;
  };
  coverage: Sourced<CoverageEntry[]> | null;
  /** The ways money gets into an account and out of it, and where each works. */
  moneyWays: Sourced<MoneyWay[]> | null;
  pricing: {
    minCashOutUsd: Sourced<number> | null;
    /** Only set if the app genuinely applies no FX margin. */
    noFxMargin: Sourced<true> | null;
    schedule: Sourced<FeeRow[]> | null;
    comparison: Sourced<PricingComparison> | null;
  };
  testimonials: Testimonial[];
  press: PressItem[];
  team: Person[];
}

export const facts: Facts = {
  company: {
    /**
     * The company behind the trade name, as the company's own privacy
     * policy names it ("Bankey LLC, doing business as Shaheen Money").
     */
    legalName: 'Bankey LLC',
    registrationNumber: null,
    registeredAddress: null,
    jurisdiction: { en: 'Washington, D.C., United States', ar: 'واشنطن العاصمة، الولايات المتحدة' },
    /**
     * From the Shaheen Money Facebook page's intro (30 September 2026).
     * A US postal address and phone
     * number: shown in Latin script in both locales, isolated left to right.
     */
    office: {
      value: {
        address: '1100 15th Street NW, Washington, DC, United States',
        phone: '+1 240-600-0946',
      },
      source: {
        name: { en: 'Shaheen Money on Facebook', ar: 'صفحة شاهين موني على فيسبوك' },
        url: 'https://www.facebook.com/people/Shaheen/61571378790273/',
        asOf: '2026-09-30',
      },
    },
  },
  licences: [],
  /**
   * Shaheen Money never takes custody. That is a stronger answer to "how
   * are my funds protected" than any safeguarding arrangement, so it is
   * stated plainly rather than softened.
   */
  safeguarding: {
    value: {
      en: 'Shaheen Money does not hold your money and does not own it. Your Shaheen Money account is self-custodial and decentralised: your balance stays under your own control, and Shaheen Money acts only as the intermediary that carries out your instructions.',
      ar: 'شاهين موني لا تحتفظ بأموالك ولا تملكها. وحسابك في شاهين موني ذاتي الحفظ ولا مركزي: يبقى رصيدك تحت سيطرتك أنت، ويقتصر دور شاهين موني على الوسيط الذي ينفّذ تعليماتك.',
    },
    source: {
      name: { en: 'Shaheen Money', ar: 'شاهين موني' },
      asOf: '2026-10-01',
    },
  },

  /**
   * What a digital dollar is and what backs it, sourced to the US federal
   * law on payment stablecoins rather than asserted by the company: the
   * GENIUS Act, sections 4(a)(1)(A) (reserves at least 1 to 1, and which
   * assets count), 4(a)(1)(C) and 4(a)(3) (monthly published composition,
   * examined monthly by a registered public accounting firm) and 4(e)(1)
   * (not government-backed, not deposit-insured). Its effective date is the
   * OCC's (Bulletin 2026-50). Checked against the statute's text on
   * govinfo.gov on 28 December 2026.
   */
  digitalDollar: {
    value: {
      en: 'A digital dollar in your Shaheen Money account is a stablecoin: a digital token designed to keep a value of one US dollar. In the United States, the GENIUS Act, signed in July 2025 and in effect from 18 January 2027, sets the rules for payment stablecoins: a permitted issuer must back them at least one to one with reserves such as US dollars, deposits at insured banks and short-term Treasury bills, publish the make-up of those reserves every month, and have that report examined each month by a registered public accounting firm. A stablecoin is not a deposit, is not insured by the FDIC, and is not issued by Shaheen Money. Your balance keeps its dollar value until you use it, instead of following your local currency.',
      ar: 'الدولار الرقمي في حساب شاهين موني عملةٌ مستقرة: رمزٌ رقمي مصمَّم ليحافظ على قيمة دولار أمريكي واحد. وفي الولايات المتحدة، ينظّم قانون GENIUS، الصادر في تموز 2025 والساري ابتداءً من 18 كانون الثاني 2027، العملات المستقرة المخصّصة للدفع: إذ يُلزم المُصدِر المرخَّص بأن يغطّيها بنسبة واحد إلى واحد على الأقل باحتياطيات مثل الدولار الأمريكي والودائع لدى بنوك مؤمَّنة وأذونات الخزانة قصيرة الأجل، وأن ينشر تركيبة هذه الاحتياطيات كل شهر، وأن تفحص شركة محاسبة عامة مسجَّلة هذا التقرير شهرياً. والعملة المستقرة ليست وديعة، ولا تؤمّنها المؤسسة الفيدرالية للتأمين على الودائع، ولا تُصدرها شاهين موني. ويحافظ رصيدك على قيمته بالدولار حتى تستخدمه، بدل أن يتبع عملتك المحلية.',
    },
    source: {
      name: {
        en: 'GENIUS Act, US Public Law 119-27, sections 4(a) and 4(e)',
        ar: 'قانون GENIUS، القانون العام الأمريكي 119-27، المادتان 4(a) و4(e)',
      },
      url: 'https://www.govinfo.gov/content/pkg/PLAW-119publ27/html/PLAW-119publ27.htm',
      asOf: '2025-07-18',
    },
  },
  ratings: { ios: null, android: null },
  network: { countries: null },
  coverage: null,
  moneyWays: {
    value: [
      {
        name: { en: 'Cash', ar: 'كاش' },
        partner: 'moneygram',
        add: {
          en: 'At a participating MoneyGram® location, where the service is available.',
          ar: 'من أحد فروع MoneyGram®\u200e المشاركة، حيث تتوفر الخدمة.',
        },
        out: {
          en: 'At a MoneyGram® location near you, with your withdrawal code and ID.',
          ar: 'من فرع MoneyGram®\u200e قريب منك، برمز السحب وهويتك.',
        },
      },
      {
        name: { en: 'Card or bank transfer', ar: 'بطاقة أو تحويل بنكي' },
        partner: 'owlpay',
        add: { en: 'In the United States only, for now.', ar: 'داخل الولايات المتحدة فقط حالياً.' },
        out: { en: 'To your card or bank account, worldwide.', ar: 'إلى بطاقتك أو حسابك البنكي، في كل العالم.' },
      },
      {
        name: { en: 'USDC', ar: 'USDC' },
        partner: 'stellar',
        add: { en: 'Send it in on Stellar, from any wallet.', ar: 'على شبكة Stellar، من أي محفظة.' },
        out: { en: 'Send it out on Stellar, from your balance.', ar: 'على شبكة Stellar، من رصيدك.' },
      },
    ],
    source: {
      name: { en: 'Shaheen Money', ar: 'شاهين موني' },
      asOf: '2026-12-27',
    },
  },
  pricing: {
    minCashOutUsd: null,
    noFxMargin: null,
    /**
     * Only what the company has confirmed. What the pickup partner charges
     * for cash is its own fee: listed, without an amount, because a fee table
     * that shows the free things and omits the one that costs money would be
     * worse than no table.
     */
    schedule: {
      value: [
        {
          item: { en: 'Receiving money', ar: 'استقبال الأموال' },
          fee: { en: 'No fee', ar: 'بدون رسوم' },
        },
        {
          item: { en: 'Sending money', ar: 'إرسال الأموال' },
          fee: { en: 'No fee', ar: 'بدون رسوم' },
        },
        {
          item: { en: 'Paying from your balance', ar: 'الدفع من رصيدك' },
          fee: { en: 'No fee', ar: 'بدون رسوم' },
        },
        {
          item: { en: 'Picking up cash', ar: 'استلام الكاش' },
          fee: { en: 'Partner’s fee', ar: 'رسوم الشريك' },
          partner: true,
        },
      ],
      source: {
        name: { en: 'Shaheen Money', ar: 'شاهين موني' },
        asOf: '2026-12-27',
      },
    },
    comparison: null,
  },
  testimonials: [],
  press: [],
  team: [
    {
      // Published on the current About page.
      name: 'Moataz Alobaid',
      role: { en: 'Founder & CEO', ar: 'المؤسس والرئيس التنفيذي' },
    },
  ],
};
