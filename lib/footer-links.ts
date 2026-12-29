export interface FooterLinkItem {
  label: string;
  href: string;
}

export const IMPORTANT_INFO_LINKS: FooterLinkItem[] = [
  { label: "Правила и условия", href: "/terms" },
  { label: "Политика конфиденциальности", href: "/privacy-policy" },
  { label: "Доставка и оплата", href: "/delivery-and-payment" },
  { label: "Возврат товара", href: "/returns" },
  { label: "О нас", href: "/about-us" },
  { label: "Свяжитесь с нами", href: "/contact" },
  { label: "Водонепроницаемость часов", href: "/water-resistance" },
  { label: "Уход за часами", href: "/watch-care" },
];

export const CONTACT_INFO = {
  hours: "Пн–Пт: 10:00–16:00",
  phoneDisplay: "+359 888 123 456",
  phoneHref: "tel:+359888123456",
  email: "support@watchcharm.example",
  instagramUrl: "https://www.instagram.com/",
};
