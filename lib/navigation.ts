export interface FilterGroup {
  title: string;
  key: string;
  items: { label: string; value: string }[];
}

export const ACCOUNT_MENU = [
  { label: "Вход", href: "/auth/login" },
  { label: "Регистрация", href: "/auth/register" },
  { label: "Мой профиль", href: "/account/profile" },
  { label: "Мои заказы", href: "/account/orders" },
  { label: "Данные о доставке", href: "/account/shipping" },
  { label: "Любимые продукты", href: "/wishlist" },
  { label: "Сравнение продуктов", href: "/compare" },
];

export const BRANDS = [
  "Garmin",
  "Omega",
  "Seiko",
  "Tissot",
  "Hamilton",
  "Longines",
  "Tag Heuer",
  "Tudor",
  "Cartier",
  "Grand Seiko",
  "Oris",
  "Citizen",
  "Junghans",
];

export const WATCH_CATEGORIES = [
  { label: "Водоустойчивые", slug: "waterproof" },
  { label: "Аналоговые", slug: "analog" },
  { label: "Дигитальные", slug: "digital" },
  { label: "Швейцарские", slug: "swiss" },
  { label: "Водолазные", slug: "diver" },
  { label: "Авиационные", slug: "pilot" },
  { label: "Золотые", slug: "gold" },
  { label: "Серебряные", slug: "silver" },
  { label: "Quartz", slug: "quartz" },
];

export const GENDER_FILTERS: FilterGroup[] = [
  {
    title: "Марки",
    key: "brand",
    items: BRANDS.slice(0, 6).map((b) => ({
      label: b,
      value: b.toLowerCase(),
    })),
  },
  {
    title: "Популярные товары",
    key: "sort",
    items: [
      { label: "Хиты продаж", value: "bestsellers" },
      { label: "Новинки", value: "newest" },
      { label: "Со скидкой", value: "sale" },
    ],
  },
  {
    title: "Вид",
    key: "type",
    items: [
      { label: "Аналоговые", value: "analog" },
      { label: "Дигитальные", value: "digital" },
      { label: "Хронографы", value: "chronograph" },
      { label: "Смарт-часы", value: "smart" },
    ],
  },
  {
    title: "Цвет",
    key: "color",
    items: [
      { label: "Чёрный", value: "black" },
      { label: "Серебряный", value: "silver" },
      { label: "Золотой", value: "gold" },
      { label: "Синий", value: "blue" },
    ],
  },
  {
    title: "Материал ремешков",
    key: "strap",
    items: [
      { label: "Нержавеющая сталь", value: "steel" },
      { label: "Кожа", value: "leather" },
      { label: "Силикон / каучук", value: "rubber" },
      { label: "Титан", value: "titanium" },
    ],
  },
  {
    title: "Цена",
    key: "price",
    items: [
      { label: "До 500 €", value: "0-500" },
      { label: "500 € – 1 500 €", value: "500-1500" },
      { label: "1 500 € – 4 000 €", value: "1500-4000" },
      { label: "От 4 000 €", value: "4000-max" },
    ],
  },
];
