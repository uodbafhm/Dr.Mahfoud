
import { Service, Review } from './types';

export const SERVICES_DATA: Service[] = [
  {
    "id": "blanchiment",
    "title": "تبييض الأسنان",
    "description": "تبييض احترافي للحصول على ابتسامة مشرقة وطبيعية بأحدث التقنيات.",
    "image": "https://images.pexels.com/photos/6529110/pexels-photo-6529110.jpeg?auto=compress&cs=tinysrgb&w=800",
    "icon": "✨"
  },
  {
    "id": "implants",
    "title": "زراعة الأسنان",
    "description": "استعادة الأسنان المفقودة بشكل دائم وجمالي يضمن لك الراحة والثقة.",
    "image": "https://i.postimg.cc/BvSgPvTW/Implants-dentaires-pas-cher-a-letranger-1536x864.webp",
    "icon": "🦷"
  },
  {
    "id": "orthodontie",
    "title": "تقويم الأسنان",
    "description": "تصحيح اصطفاف الأسنان للأطفال والكبار للحصول على مظهر متناسق وصحي.",
    "image": "https://images.pexels.com/photos/6528909/pexels-photo-6528909.jpeg?auto=compress&cs=tinysrgb&w=800",
    "icon": "📏"
  },
  {
    "id": "soins",
    "title": "علاج التسوس",
    "description": "علاج سريع وبدون ألم لحساسية وتسوس الأسنان مع الحفاظ على بنية السن.",
    "image": "https://i.postimg.cc/T3SsxfVR/imgi-24-Dental-Caries-Cavity-2.jpg",
    "icon": "🛡️"
  },
  {
    "id": "detartrage",
    "title": "تنظيف الأسنان وإزالة الجير",
    "description": "إزالة الجير والبلاك للحفاظ على صحة اللثة وانتعاش الفم.",
    "image": "https://i.postimg.cc/MHVYxqgY/Detartrage-polissage.webp",
    "icon": "🧼"
  },
  {
    "id": "extraction",
    "title": "خلع الأسنان",
    "description": "خلع آمن للأسنان المتضررة مع عناية خاصة لتخفيف الألم وتسريع الشفاء.",
    "image": "https://i.postimg.cc/kgBBtfgm/Extraction-dentaire.jpg",
    "icon": "🗜️"
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: "1",
    author: "أحمد العبري",
    rating: 5,
    comment: "أفضل عيادة أسنان تعاملت معها في صور. الدكتور محفوظ قمة في الأخلاق والاحترافية.",
    date: "قبل أسبوع",
    avatar: "https://picsum.photos/seed/ahmed/100/100"
  },
  {
    id: "2",
    author: "Sara Williams",
    rating: 5,
    comment: "Very professional staff and clean clinic in Sur. Dr. Mahfoud explains everything clearly.",
    date: "2 weeks ago",
    avatar: "https://picsum.photos/seed/sara/100/100"
  },
  {
    id: "3",
    author: "خالد المعمري",
    rating: 5,
    comment: "تجربة ممتازة في زراعة الأسنان، لم أشعر بأي ألم والنتائج رائعة.",
    date: "قبل شهر",
    avatar: "https://picsum.photos/seed/khaled/100/100"
  }
];

export const CLINIC_INFO = {
  phone: "+96896213999",
  whatsapp: "+96896213999",
  mapsLink: "https://www.google.com/maps/place/%D8%B9%D9%8A%D8%A7%D8%AF%D9%87+%D8%A7%D8%B3%D9%86%D8%A7%D9%86+%D9%85%D8%AD%D9%81%D9%88%D8%B8%E2%80%AD/@22.5742364,59.4844823,14z/data=!4m6!3m5!1s0x3e90a3b4fe528fd1:0xb702bfd81dfc5388!8m2!3d22.5775366!4d59.51367!16s%2Fg%2F11n5l0lrr3?entry=ttu",
  locationName: "Oman, Sur",
};
