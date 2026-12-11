export const ABAYA_SIZES = ["S", "M", "L", "XL"] as const;
export type AbayaSize = (typeof ABAYA_SIZES)[number];

export type AbayaFabric = "كريب" | "حرير" | "لينن";
export type AbayaOccasion = "يومي" | "مناسبات" | "رسمي";

export interface AbayaProduct {
  id: string;
  name: string;
  englishName: string;
  description: string;
  fabric: AbayaFabric;
  occasion: AbayaOccasion;
  price: number;
  image: string;
  detailImage: string;
  label?: string;
}

export interface CartItem {
  productId: string;
  size: AbayaSize;
  quantity: number;
}

export const ABAYA_PRODUCTS: AbayaProduct[] = [
  {
    id: "sukoon",
    name: "عباية سُكون",
    englishName: "Sukoon",
    description: "قصة انسيابية بخطوط هادئة، من كريب مطفي ينسدل بخفة ويحافظ على أناقته طوال اليوم.",
    fabric: "كريب",
    occasion: "يومي",
    price: 389,
    image: "/images/images%20(93).jpeg",
    detailImage: "/images/images%20(94).jpeg",
    label: "الأكثر طلباً",
  },
  {
    id: "lujain",
    name: "عباية لُجين",
    englishName: "Lujain",
    description: "حرير بلمعة خافتة وتفاصيل دقيقة تمنح إطلالة المناسبات حضوراً متوازناً.",
    fabric: "حرير",
    occasion: "مناسبات",
    price: 459,
    image: "/images/images%20(94).jpeg",
    detailImage: "/images/images%20(95).jpeg",
    label: "وصل حديثاً",
  },
  {
    id: "riwa",
    name: "عباية رِواء",
    englishName: "Riwa",
    description: "تصميم يومي من الكريب الناعم، بأكتاف مرتبة واتساع مريح للحركة.",
    fabric: "كريب",
    occasion: "يومي",
    price: 425,
    image: "/images/images%20(95).jpeg",
    detailImage: "/images/images%20(97).jpeg",
  },
  {
    id: "maha",
    name: "عباية مَها",
    englishName: "Maha",
    description: "قصة رسمية متقنة بملمس غني وتفاصيل رصينة تناسب اللقاءات والمناسبات الخاصة.",
    fabric: "حرير",
    occasion: "رسمي",
    price: 520,
    image: "/images/images%20(97).jpeg",
    detailImage: "/images/images%20(98).jpeg",
  },
  {
    id: "lama",
    name: "عباية لَمى",
    englishName: "Lama",
    description: "لينن خفيف بملمس طبيعي وقصة واسعة تمنحك راحة وأناقة في الأيام الهادئة.",
    fabric: "لينن",
    occasion: "يومي",
    price: 475,
    image: "/images/images%20(98).jpeg",
    detailImage: "/images/images%20(99).jpeg",
  },
  {
    id: "taraf",
    name: "عباية تَرف",
    englishName: "Taraf",
    description: "عباية مناسبات بتوازن بين انسيابية القماش وحدّة التفاصيل الراقية.",
    fabric: "كريب",
    occasion: "مناسبات",
    price: 549,
    image: "/images/images%20(99).jpeg",
    detailImage: "/images/images%20(100).jpeg",
    label: "اختيار المحررة",
  },
];
