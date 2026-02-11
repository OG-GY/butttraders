"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'ur';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    "nav.products": "Products",
    "nav.about": "About",
    "nav.contact": "Contact Us",
    "hero.badge": "#1 Wholesale Dealer in Gadgets",
    "hero.title_part1": "Your Ultimate",
    "hero.title_gradient": "Wholesale Hub",
    "hero.title_part2": "for Gadgets",
    "hero.desc": "Superior quality mobile accessories at unbeatable bulk rates. We empower shopkeepers with the latest tech products and lightning-fast delivery in Chichawatni, Pakpattan, Vehari, and surrounding cities.",
    "hero.cta_contact": "Contact Now",
    "hero.cta_products": "View Products",
    "hero.stat.products": "Bulk Products",
    "hero.stat.clients": "Trusted Clients",
    "hero.stat.delivery": "Fast Delivery",
    "about.title_part1": "Our",
    "about.title_yellow": "Commitment",
    "about.desc1": "At Butt Traders, we understand the challenges of running a mobile retail shop. That's why we focus 100% on wholesale supply, ensuring you get the products you need, when you need them, at prices that let you grow your business.",
    "about.desc2": "We source directly from manufacturers to provide you with the latest mobile accessories and gadgets before they hit the general market.",
    "about.why_title": "Why Choose",
    "about.why_yellow": "Butt Traders?",
    "about.reason1_title": "Unbeatable Bulk Rates",
    "about.reason1_desc": "The more you buy, the more you save. We offer tiered pricing for all shopkeepers.",
    "about.reason2_title": "Verified Quality",
    "about.reason2_desc": "Every item in our stock is tested to ensure it meets our high standards of durability.",
    "about.reason3_title": "Exclusive Mobile First Experience",
    "about.reason3_desc": "Browse our latest arrivals and contact us directly from your phone easily.",
    "products.title": "Our Wholesale",
    "products.title_yellow": "Stock",
    "products.desc": "We specialize in bulk quantities. Browse our top-selling categories designed for mobile shopkeepers.",
    "products.custom_order": "Need something specific? Contact us for custom bulk orders.",
    "products.whatsapp_cta": "Chat with Wholesale Manager",
    "products.view_all": "View All",
    "contact.title": "Reach Out to",
    "contact.title_yellow": "Butt Traders",
    "contact.desc": "We are here to support your business. Whether you need a small bulk order or massive quantity, contact us for the best possible rates.",
    "contact.call_title": "Call Us Directly",
    "contact.call_sub": "Available 10 AM - 10 PM",
    "contact.visit_title": "Visit Shop",
    "contact.visit_sub": "Main Wholesale Point",
    "contact.whatsapp_title": "WhatsApp",
    "contact.whatsapp_sub": "Send Message Now",
    "contact.inquiry_title": "Quick",
    "contact.inquiry_yellow": "Inquiry",
    "contact.label_shop": "Shop Name",
    "contact.label_phone": "Phone Number",
    "contact.label_items": "Items Needed",
    "contact.placeholder_shop": "Your Mobile Shop",
    "contact.placeholder_items": "List items you want to buy in bulk...",
    "contact.btn_submit": "Submit Inquiry",
    "contact.footer_note": "Form is currently for display. Please use WhatsApp for urgent orders.",
    "lang.select": "Select Language",
    "cat.collection": "Collection",
    "cat.tagline_start": "Official wholesale price list for premium",
    "cat.tagline_end": "Direct factory rates available for bulk quantities.",
    "cat.price": "Price",
    "cat.min_qty": "Min Qty",
    "cat.specs": "Key Specs",
    "cat.btn_inquiry": "Inquiry",
    "cat.empty_title": "New stock arriving soon for this category!",
    "cat.empty_btn": "Return to Stock Hub",
    "cat.chargers.title": "Fast Chargers",
    "cat.chargers.desc": "Premium quality adapters for all mobile brands.",
    "cat.cables.title": "Durable Cables",
    "cat.cables.desc": "Unbreakable Type-C, Lightning, and Micro USB cables.",
    "cat.powerbanks.title": "Power Banks",
    "cat.powerbanks.desc": "High capacity portable chargers for bulk supply.",
    "cat.gadgets.title": "Smart Gadgets",
    "cat.gadgets.desc": "Smartwatches, Earbuds, and latest tech accessories.",
    "cat.protection.title": "Protection",
    "cat.protection.desc": "Tempered glass and premium mobile covers.",
    "cat.audio.title": "Audio Gear",
    "cat.audio.desc": "Wired and wireless headphones & earphones."
  },
  ur: {
    "nav.products": "مصنوعات",
    "nav.about": "ہمارے بارے میں",
    "nav.contact": "رابطہ کریں",
    "hero.badge": "گیجٹس میں نمبر 1 ہول سیل ڈیلر",
    "hero.title_part1": "آپ کا بہترین",
    "hero.title_gradient": "ہول سیل مرکز",
    "hero.title_part2": "گیجٹس کے لیے",
    "hero.desc": "بہترین کوالٹی کے موبائل لوازمات ناقابل شکست ہول سیل ریٹس پر۔ ہم چیچہ وطنی، پاکپتن، وہاڑی اور ان کے گردونواح کے شہروں میں دکانداروں کو جدید ترین مصنوعات اور تیز ترین ڈیلیوری فراہم کرتے ہیں۔",
    "hero.cta_contact": "ابھی رابطہ کریں",
    "hero.cta_products": "مصنوعات دیکھیں",
    "hero.stat.products": "تھوک مصنوعات",
    "hero.stat.clients": "بھروسہ مند کلائنٹس",
    "hero.stat.delivery": "تیز ڈیلیوری",
    "about.title_part1": "ہمارا",
    "about.title_yellow": "عزم",
    "about.desc1": "بٹ ٹریڈرز پر، ہم موبائل ریٹیل شاپ چلانے کے چیلنجز کو سمجھتے ہیں۔ اسی لیے ہم 100% ہول سیل سپلائی پر توجہ دیتے ہیں تاکہ آپ کو وہ مصنوعات ملیں جن کی آپ کو ضرورت ہے۔",
    "about.desc2": "ہم براہ راست مینوفیکچررز سے سامان حاصل کرتے ہیں تاکہ آپ کو مارکیٹ میں آنے سے پہلے جدید ترین لوازمات مل سکیں۔",
    "about.why_title": "کیوں منتخب کریں",
    "about.why_yellow": "بٹ ٹریڈرز؟",
    "about.reason1_title": "بہترین تھوک ریٹس",
    "about.reason1_desc": "جتنا زیادہ آپ خریدیں گے، اتنا ہی زیادہ آپ بچائیں گے۔ ہم تمام دکانداروں کے لیے بہترین قیمتیں پیش کرتے ہیں۔",
    "about.reason2_title": "تصدیق شدہ معیار",
    "about.reason2_desc": "ہمارے اسٹاک کی ہر چیز کا تجربہ کیا جاتا ہے تاکہ یہ یقینی بنایا جا سکے کہ یہ معیار پر پورا اترتی ہے۔",
    "about.reason3_title": "موبائل فرسٹ تجربہ",
    "about.reason3_desc": "ہماری تازہ ترین آمد دیکھیں اور اپنے فون سے براہ راست ہم سے رابطہ کریں۔",
    "products.title": "ہمارا ہول سیل",
    "products.title_yellow": "اسٹاک",
    "products.desc": "ہم تھوک مقدار میں مہارت رکھتے ہیں۔ موبائل دکانداروں کے لیے ڈیزائن کردہ ہماری بہترین کیٹیگریز دیکھیں۔",
    "products.custom_order": "کچھ خاص چاہیے؟ کسٹم آرڈرز کے لیے ہم سے رابطہ کریں۔",
    "products.whatsapp_cta": "ہول سیل مینیجر سے بات کریں",
    "products.view_all": "سب دیکھیں",
    "contact.title": "رابطہ کریں",
    "contact.title_yellow": "بٹ ٹریڈرز سے",
    "contact.desc": "ہم آپ کے کاروبار کو سپورٹ کرنے کے لیے یہاں موجود ہیں۔ چاہے آپ کو چھوٹا آرڈر چاہیے یا بڑی مقدار، بہترین نرخوں کے لیے ہم سے رابطہ کریں۔",
    "contact.call_title": "براہ راست کال کریں",
    "contact.call_sub": "دستیاب: صبح 10 بجے سے رات 10 بجے تک",
    "contact.visit_title": "دکان پر تشریف لائیں",
    "contact.visit_sub": "مین ہول سیل پوائنٹ",
    "contact.whatsapp_title": "واٹس ایپ",
    "contact.whatsapp_sub": "ابھی پیغام بھیجیں",
    "contact.inquiry_title": "فوری",
    "contact.inquiry_yellow": "انکوائری",
    "contact.label_shop": "دکان کا نام",
    "contact.label_phone": "فون نمبر",
    "contact.label_items": "مطلوبہ چیزیں",
    "contact.placeholder_shop": "آپ کی موبائل شاپ",
    "contact.placeholder_items": "وہ اشیاء لکھیں جو آپ تھوک میں خریدنا چاہتے ہیں...",
    "contact.btn_submit": "انکوائری بھیجیں",
    "contact.footer_note": "فارم فی الحال صرف دکھانے کے لیے ہے۔ فوری آرڈرز کے لیے واٹس ایپ استعمال کریں۔",
    "lang.select": "زبان منتخب کریں",
    "cat.collection": "کلیکشن",
    "cat.tagline_start": "پریمیم کے لیے آفیشل ہول سیل پرائس لسٹ",
    "cat.tagline_end": "تھوک مقدار کے لیے براہ راست فیکٹری نرخ دستیاب ہیں۔",
    "cat.price": "قیمت",
    "cat.min_qty": "کم از کم مقدار",
    "cat.specs": "اہم خصوصیات",
    "cat.btn_inquiry": "انکوائری",
    "cat.empty_title": "اس کیٹیگری کے لیے نیا اسٹاک جلد آرہا ہے!",
    "cat.empty_btn": "اسٹاک ہب پر واپس جائیں",
    "cat.chargers.title": "تیز چارجرز",
    "cat.chargers.desc": "تمام موبائل برانڈز کے لیے بہترین کوالٹی کے اڈاپٹر۔",
    "cat.cables.title": "پائیدار کیبلز",
    "cat.cables.desc": "ناقابلِ شکست ٹائپ-سی، آئی فون اور مائیکرو USB کیبلز۔",
    "cat.powerbanks.title": "پاور بینک",
    "cat.powerbanks.desc": "تھوک سپلائی کے لیے زیادہ گنجائش والے پورٹیبل چارجرز۔",
    "cat.gadgets.title": "سمارٹ گیجٹس",
    "cat.gadgets.desc": "سمارٹ واچز، ایئربڈز اور جدید ترین لوازمات۔",
    "cat.protection.title": "حفاظت",
    "cat.protection.desc": "ٹیمپرڈ گلاس اور پریمیم موبائل کور۔",
    "cat.audio.title": "آڈیو گیئر",
    "cat.audio.desc": "وائرڈ اور وائرلیس ہیڈ فونز اور ہینڈز فری۔"
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang && (savedLang === 'en' || savedLang === 'ur')) {
      setLanguageState(savedLang);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return (translations[language] as any)[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      <div dir={language === 'ur' ? 'rtl' : 'ltr'} className={language === 'ur' ? 'font-urdu' : ''}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
