import { defineCopy } from './define';

/** The blog's own words. The posts are in src/content/blog/<locale>/. */
export const blog = defineCopy({
  en: {
    meta: {
      title: 'Shaheen Money blog: money across borders, explained',
      description:
        'Plain explanations of digital dollars, the real cost of sending money abroad, cash pickup and staying safe from scams. Every figure comes with its source.',
    },
    title: 'Money across borders, *explained.*',
    lead: 'What a digital dollar is, what sending money really costs, and how to keep yours safe. Every figure comes with its source.',
    categories: {
      dollars: 'Digital dollars',
      costs: 'Costs',
      cash: 'Cash',
      safety: 'Safety',
      partners: 'Partnership',
    },
    by: 'By',
    minutes: (n: number) => `${n} min read`,
    more: 'Keep reading',
    all: 'All posts',
    sources: 'Sources',
    sourcesNote: 'Sources last checked:',
    disclaimer: 'This post is general information. It is not financial, legal or tax advice.',
    share: {
      label: 'Share this post',
      copy: 'Copy link',
      copied: 'Link copied',
      whatsapp: 'WhatsApp',
      linkedin: 'LinkedIn',
      facebook: 'Facebook',
    },
  },
  ar: {
    meta: {
      title: 'مدونة شاهين موني | الأموال عبر الحدود، بوضوح',
      description:
        'شرح واضح للدولار الرقمي، والكلفة الحقيقية لإرسال الأموال إلى الخارج، واستلامها نقداً، والحماية من الاحتيال. ومع كل رقم مصدره.',
    },
    title: 'الأموال عبر الحدود، *بوضوح.*',
    lead: 'ما هو الدولار الرقمي، وكم يكلّف إرسال الأموال فعلاً، وكيف تحافظ على أموالك. ومع كل رقم مصدره.',
    categories: {
      dollars: 'الدولار الرقمي',
      costs: 'الكلفة',
      cash: 'النقد',
      safety: 'الأمان',
      partners: 'شراكة',
    },
    by: 'بقلم',
    minutes: (n: number) => (n === 1 ? 'دقيقة قراءة' : n === 2 ? 'دقيقتا قراءة' : `${n} ${n <= 10 ? 'دقائق' : 'دقيقة'} قراءة`),
    more: 'تابع القراءة',
    all: 'كل المقالات',
    sources: 'المصادر',
    sourcesNote: 'آخر مراجعة للمصادر:',
    disclaimer: 'هذا المقال للمعلومات العامة، وليس نصيحة مالية أو قانونية أو ضريبية.',
    share: {
      label: 'شارك المقال',
      copy: 'انسخ الرابط',
      copied: 'نُسخ الرابط',
      whatsapp: 'واتساب',
      linkedin: 'لينكدإن',
      facebook: 'فيسبوك',
    },
  },
});
