// بيانات المنيو - جميع الأسماء والأسعار مأخوذة من ملف المنيو.
// الأسعار بالريال السعودي (ر.س).
// لإضافة صورة لمنتج: ضع الصورة في /public/menu واكتب مسارها في خانة image للمنتج نفسه.
// مثال: { name: "كرسبي بروست 4 قطع", price: 19, image: "/menu/crispy-broast-4.jpg" }
// يُفضّل أن تكون الصور بنسبة 4:3 وبعرض 800px تقريباً لتحميل سريع.

export const restaurant = {
  // اسم المطعم - يظهر في العنوان والصفحة الرئيسية
  name: "TCF",
  tagline: "وجبات مقرمشة وطازجة، تُقدَّم بأفضل الطعم",
};

const BROAST_4 = "الأربع قطع يشمل بطاطس + 2 تومية + 2 كاتشب + 2 خبز";
const BROAST_2 = "الاثنين قطع يشمل بطاطس + 1 تومية + 1 كاتشب + 1 خبز";
const PIECES_7_8 = "يشمل بطاطس + 2 تومية + 2 كاتشب + 2 خبز";

export const sections = [
  {
    id: "broast",
    title: "البروست",
    note: "إضافة مشروب 3 ريال",
    items: [
      { name: "كرسبي بروست 4 قطع", price: 19, desc: BROAST_4 },
      { name: "كرسبي بروست 2 قطعة", price: 10, desc: BROAST_2 },
      { name: "فليفر بروست 4 قطع", price: 19, desc: BROAST_4, spicy: true },
      { name: "فليفر بروست 2 قطعة", price: 10, desc: BROAST_2, spicy: true },
    ],
  },
  {
    id: "new",
    title: "الوجبات الجديدة",
    items: [
      { name: "دينامايت تشيكن", price: 26, spicy: true },
      { name: "دينامايت شريمب", price: 32 },
      { name: "وجبة كلاسيك فليفر", price: 29, spicy: true },
      { name: "وجبة كلاسيك كرسبي", price: 29, spicy: true },
    ],
  },
  {
    id: "musahab",
    title: "المسحب",
    items: [
      { name: "كرسبي مسحب 8 قطع", price: 19, desc: "الثماني قطع " + PIECES_7_8 },
      { name: "فليفر مسحب 8 قطع", price: 19, desc: "الثماني قطع " + PIECES_7_8, spicy: true },
    ],
  },
  {
    id: "seafood",
    title: "المأكولات البحرية",
    note: "إضافة مشروب 3 ريال",
    items: [
      { name: "سمك 7 قطع", price: 19, desc: "السبع قطع " + PIECES_7_8 },
      { name: "ربيان 8 قطعة", price: 25, desc: "الثماني قطع " + PIECES_7_8 },
    ],
  },
  {
    id: "strips",
    title: "الاستربس",
    note: "إضافة مشروب 3 ريال",
    items: [
      { name: "كرسبي استربس 7 قطع", price: 18, desc: "السبع قطع " + PIECES_7_8 },
      { name: "فليفر استربس 7 قطعة", price: 19, desc: "السبع قطع " + PIECES_7_8, spicy: true },
    ],
  },
  {
    id: "breakfast",
    title: "الإفطار",
    // TODO: الشارة الدائرية بسعر 6 ريال غير واضحة في المنيو - تحتاج مراجعة
    items: [
      { name: "كرسبي مسحب ساندوتش", price: 10, desc: "450 - 600 سعرة" },
      { name: "فليفر مسحب ساندوتش", price: 10, spicy: true, desc: "450 - 600 سعرة" },
      { name: "بيض كرسبي فليفر", price: 5, desc: "450 - 600 سعرة" },
    ],
  },
  {
    id: "sandwiches",
    title: "الساندوتشات",
    // TODO: الشارة الدائرية بسعر 18 ريال غير واضحة في المنيو - تحتاج مراجعة
    items: [
      { name: "كرسبي راب استربس", price: 12, desc: "400 - 500 سعرة" },
      { name: "فليفر راب استربس", price: 12, spicy: true, desc: "400 - 500 سعرة" },
    ],
  },
  {
    id: "burger",
    title: "البرجر",
    // TODO: الشارة الدائرية بسعر 18 ريال غير واضحة في المنيو - تحتاج مراجعة
    items: [
      { name: "كرسبي برجر", price: 12, desc: "450 - 600 سعرة" },
      { name: "فليفر برجر", price: 12, spicy: true, desc: "450 - 600 سعرة" },
    ],
  },
  {
    id: "sauces",
    title: "الصوصات",
    items: [
      { name: "كرسبي فليفر صوص", price: 2, spicy: true, desc: "130 سعرة" },
      { name: "شطة", price: 2, spicy: true, desc: "30 سعرة" },
      { name: "باريكيو", price: 2, desc: "80 سعرة" },
      { name: "رانش", price: 2, desc: "100 سعرة" },
      { name: "ثوم", price: 2, desc: "100 سعرة" },
      { name: "جبن", price: 2, desc: "100 سعرة" },
      { name: "عسل حار", price: 2, desc: "90 سعرة" },
      { name: "كاتشب", price: 2, desc: "30 سعرة" },
    ],
  },
  {
    id: "drinks",
    title: "المشروبات",
    items: [
      { name: "مشروبات غازية", price: 3, desc: "150 سعرة" },
      { name: "ماء", price: 1, desc: "0 سعرة" },
    ],
  },
  {
    id: "desserts",
    title: "الحلويات",
    items: [{ name: "شوكولاتة", price: 6, desc: "2 حبة" }],
  },
];
