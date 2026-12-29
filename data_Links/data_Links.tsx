import type { ReactNode } from "react";

export interface Watch {
  id: string;
  name: string;
  shortDescription: string[];
  description: string;
  price: number;
  imageSrc: string;
  imageAlt: string;
  image: string;
}

export const WATCHES: Watch[] = [
  {
    id: "watch-1",
    name: "Garmin Fenix 7 Pro",
    shortDescription: [
      "Advanced GPS tracking",
      "Long battery life",
      "Durable design",
    ],
    description:
      "The Garmin Fenix 7 Pro is a high-performance smartwatch designed for outdoor enthusiasts and athletes.",
    price: 599.99,
    imageSrc: "/images/garmin-fenix-7-pro.jpg",
    imageAlt: "Garmin Fenix 7 Pro",
    image: "/images/garmin-fenix-7-pro.jpg",
  },
  {
    id: "watch-2",
    name: "Garmin Epix Pro Gen 2",
    shortDescription: [
      "Advanced GPS tracking",
      "Long battery life",
      "Durable design",
    ],
    description:
      "The Garmin Epix Pro Gen 2 is a high-performance smartwatch designed for outdoor enthusiasts and athletes.",
    price: 699.99,
    imageSrc: "/images/garmin-epix-pro-gen-2.jpg",
    imageAlt: "Garmin Epix Pro Gen 2",
    image: "/images/garmin-epix-pro-gen-2.jpg",
  },

  {
    id: "watch-3",
    name: "Garmin Instinct 2",
    shortDescription: [
      "Advanced GPS tracking",
      "Long battery life",
      "Durable design",
    ],
    description:
      "The Garmin Instinct 2 is a high-performance smartwatch designed for outdoor enthusiasts and athletes.",
    price: 499.99,
    imageSrc: "/images/garmin-instinct-2.jpg",
    imageAlt: "Garmin Instinct 2",
    image: "/images/garmin-instinct-2.jpg",
  },
];

export type SocialIconId = "icon-facebook" | "icon-instagram" | "icon-youtube";

export interface NavLink {
  label: string;
  href: string;
  current: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
  iconID?: SocialIconId;
  icon?: ReactNode;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/", current: true },
  { label: "About Us", href: "/about-us", current: false },
  { label: "Catalog", href: "/catalog", current: false },
  { label: "Reviews", href: "/reviews", current: false },
  { label: "Contact Us", href: "/contact-us", current: false },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    iconID: "icon-facebook",
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <rect width="32" height="32" rx="7" fill="#1877F2" />
        <path
          fill="#FFFFFF"
          d="M19.6 9.2h3.4V5.3h-3.4c-3.4 0-5.4 2.1-5.4 5.4v2.6h-3.2v3.9h3.2V27h4.4v-9.8h3.3l0.5-3.9h-3.8v-2.3c0-1.1 0.5-1.8 1.8-1.8z"
        />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    iconID: "icon-instagram",
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient
            id="watchcharm-ig-gradient"
            x1="15%"
            y1="90%"
            x2="85%"
            y2="10%"
          >
            <stop offset="0%" stopColor="#F58529" />
            <stop offset="35%" stopColor="#DD2A7B" />
            <stop offset="70%" stopColor="#8134AF" />
            <stop offset="100%" stopColor="#515BD4" />
          </linearGradient>
        </defs>
        <rect
          width="32"
          height="32"
          rx="8"
          fill="url(#watchcharm-ig-gradient)"
        />
        <rect
          x="7"
          y="7"
          width="18"
          height="18"
          rx="5"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.2"
        />
        <circle
          cx="16"
          cy="16"
          r="4.2"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.2"
        />
        <circle cx="21.3" cy="10.7" r="1.35" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    iconID: "icon-youtube",
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <rect x="2" y="6" width="28" height="20" rx="6" fill="#FF0000" />
        <polygon points="13.5,11.2 21.2,16 13.5,20.8" fill="#FFFFFF" />
      </svg>
    ),
  },
];
