import { FAQItem } from '../types/faq';

export const faqs: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'water',
    categoryLabel: 'Water Treatment',
    tagEn: 'Automatic Water Lines',
    tagUr: 'پانی کی لائنیں',
    iconName: 'needle',
    questionEn: 'How should CS Guard 20 be dosed in automatic nipple drinking lines?',
    answerEn:
      'For routine flock maintenance, administer 1 ml per 2 to 3 Litres of clean drinking water for 3 to 5 consecutive days. In hard water areas (TDS > 800 ppm), test water pH at the furthest drinker nipple after 2 hours to confirm pH is maintained between 3.8 and 4.2.',
    questionUr: 'سی ایس گارڈ 20 کو آٹومیٹک نپل لائنوں میں کیسے استعمال کریں؟',
    answerUr:
      'سی ایس گارڈ 20 کو پینے کے صاف پانی میں 1 ملی لیٹر فی 2 سے 3 لیٹر پانی کے تناسب سے 3 سے 5 دن تک چلائیں۔ سخت پانی والے علاقوں میں پائپ لائن کے آخری نپل پر پانی کا پی ایچ لازمی چیک کریں تاکہ پی ایچ 3.8 سے 4.2 کے درمیان رہے۔',
    metadata: {
      targetPh: '3.8 - 4.2',
      duration: '3 - 5 Days',
      dosage: '1 ml / 2-3 Litres',
    },
  },
  {
    id: 'faq-2',
    category: 'water',
    categoryLabel: 'Water Treatment',
    tagEn: 'Tank Compatibility',
    tagUr: 'ٹینک میں مکسنگ',
    iconName: 'water-outline',
    questionEn: 'Can CRD Mint and Acido Forte be mixed together in the same header tank?',
    answerEn:
      'We recommend administering organic acidifiers and essential oil bronchodilators in alternate morning and afternoon drinking cycles. Direct mixing in concentrated header tanks may cause essential oil phase separation and reduce active absorption.',
    questionUr: 'کیا سی آر ڈی منٹ اور ایسیڈو فورٹ کو ایک ہی ٹینک میں ملا سکتے ہیں؟',
    answerUr:
      'سی آر ڈی منٹ اور ایسیڈو فورٹ کو ایک ساتھ ہیڈر ٹینک میں مکس نہ کریں۔ صبح کے وقت ایسیڈو فورٹ اور دوپہر کے پانی میں سی آر ڈی منٹ کا استعمال سب سے زیادہ مفید اور موثر نتائج دیتا ہے۔',
    metadata: {
      duration: 'Alternate Cycles',
      dosage: 'Morning / Afternoon',
    },
  },
  {
    id: 'faq-3',
    category: 'product',
    categoryLabel: 'Product Usage',
    tagEn: 'Heat Stress Protocol',
    tagUr: 'گرمی اور اسٹریس',
    iconName: 'thermometer-high',
    questionEn: 'What is the recommended protocol for Frost during extreme summer heatwaves?',
    answerEn:
      'During severe summer temperatures exceeding 35°C, administer Frost at 1 ml per 2 to 3 Litres of fresh drinking water from 10:00 AM to 5:00 PM. Frost restores depleted electrolytes, supplies cellular betaine, and prevents heat exhaustion mortality.',
    questionUr: 'شدید گرمی اور لو میں فراسٹ (Frost) کا صحیح طریقہ استعمال کیا ہے؟',
    answerUr:
      'شدید گرمی (35 ڈگری سینٹی گریڈ سے زائد) کے دوران فراسٹ 1 ملی لیٹر فی 2 سے 3 لیٹر پانی میں صبح 10 بجے سے شام 5 بجے تک چلائیں۔ یہ پرندوں میں نمکیات کی کمی پوری کرتا ہے اور گرمی کی وجہ سے اموات روکتا ہے۔',
    metadata: {
      duration: '10 AM - 5 PM',
      dosage: '1 ml / 2-3 Litres',
    },
  },
  {
    id: 'faq-4',
    category: 'product',
    categoryLabel: 'Product Usage',
    tagEn: 'Immune & Vaccination',
    tagUr: 'ویکسینیشن اور قوتِ مدافعت',
    iconName: 'shield-check-outline',
    questionEn: 'When is the best timing to administer Immunit Z during the vaccination schedule?',
    answerEn:
      'Administer Immunit Z 24 hours prior to vaccination and continue for 3 consecutive days post-vaccination at 1 ml per 4 Litres of water. Its nucleotides and lysozyme amplify circulating B & T cell antibody titers without interfering with live vaccine strains.',
    questionUr: 'ویکسینیشن کے دوران امیونیٹ زیڈ (Immunit Z) کب دینا چاہیے؟',
    answerUr:
      'ویکسینیشن سے ایک دن پہلے اور ویکسین کے بعد 3 دن تک مسلسل امیونیٹ زیڈ 1 ملی لیٹر فی 4 لیٹر پانی میں دیں۔ یہ پرندے کے اینٹی باڈی ٹائٹر کو مضبوط بناتا ہے اور ویکسین کے دباؤ سے محفوظ رکھتا ہے۔',
    metadata: {
      duration: '4 Days (1 pre + 3 post)',
      dosage: '1 ml / 4 Litres',
    },
  },
  {
    id: 'faq-5',
    category: 'storage',
    categoryLabel: 'Storage & Cold Chain',
    tagEn: 'Storage Conditions',
    tagUr: 'اسٹوریج اور درجہ حرارت',
    iconName: 'package-variant-closed',
    questionEn: 'What are the optimal storage conditions for liquid formulations like Task 1 and Topvit?',
    answerEn:
      'Store all Merlin Life Care oral liquid products in a cool, well-ventilated dispensary below 25°C, away from direct sunlight. Ensure containers are tightly capped after use to preserve volatile essential oils and vitamin co-factors.',
    questionUr: 'ٹاسک 1 اور ٹاپ وٹ جیسے مائع فارمولیشنز کو کیسے محفوظ رکھیں؟',
    answerUr:
      'مرلن لائف کیئر کی تمام ادویات کو خشک اور ہوادار جگہ پر 25 ڈگری سینٹی گریڈ سے کم درجہ حرارت پر اور براہِ راست دھوپ سے دور رکھیں۔ بوتل کے ڈھکن کو ہر استعمال کے بعد اچھی طرح بند رکھیں۔',
    metadata: {
      duration: 'Storage < 25°C',
    },
  },
  {
    id: 'faq-6',
    category: 'troubleshooting',
    categoryLabel: 'Farm Troubleshooting',
    tagEn: 'Renal Urates & Gout',
    tagUr: 'گردوں کی سوزش اور گاؤٹ',
    iconName: 'flask-outline',
    questionEn: 'How does Renoguard Flush resolve renal blockage and visceral gout?',
    answerEn:
      'Renoguard Flush provides high concentrations of ammonium chloride and sorbitol. Ammonium chloride gently acidifies urine, dissolving obstructing uric acid crystals in kidney tubules, while sorbitol stimulates osmotic diuresis for rapid clearance.',
    questionUr: 'رینوگارڈ فلش گردوں کی سوزش اور یورک ایسڈ کی بندش کو کیسے کھولتا ہے؟',
    answerUr:
      'رینوگارڈ فلش میں موجود امونیم کلورائیڈ اور سوربیٹول پیشاب کی نالیوں میں جمے ہوئے یورک ایسڈ کرسٹلز کو تحلیل کر کے بہا دیتے ہیں، جس سے گردوں کی سوزش اور گاؤٹ میں فوری افاقہ ہوتا ہے۔',
    metadata: {
      duration: '3 - 5 Days',
      dosage: '1 g / 2-3 Litres',
    },
  },
];
