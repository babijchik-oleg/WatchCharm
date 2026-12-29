"use client";

export default function SvgSprite() {
  return (
    <svg
      aria-hidden="true"
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <symbol id="icon-facebook" viewBox="0 0 32 32">
          <rect width="32" height="32" rx="7" fill="#1877F2" />
          <path
            fill="#FFFFFF"
            d="M19.6 9.2h3.4V5.3h-3.4c-3.4 0-5.4 2.1-5.4 5.4v2.6h-3.2v3.9h3.2V27h4.4v-9.8h3.3l0.5-3.9h-3.8v-2.3c0-1.1 0.5-1.8 1.8-1.8z"
          />
        </symbol>
        <symbol id="icon-instagram" viewBox="0 0 32 32">
          <defs>
            <linearGradient
              id="sprite-ig-gradient"
              x1="15%"
              y1="90%"
              x2="85%"
              y2="10%"
            >
              <stop offset="0%" stopColor="#F58529" />
              <stop offset="40%" stopColor="#DD2A7B" />
              <stop offset="75%" stopColor="#8134AF" />
              <stop offset="100%" stopColor="#515BD4" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="8" fill="url(#sprite-ig-gradient)" />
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
        </symbol>

        <symbol id="icon-youtube" viewBox="0 0 32 32">
          <rect x="2" y="6" width="28" height="20" rx="6" fill="#FF0000" />
          <polygon points="13.5,11.2 21.2,16 13.5,20.8" fill="#FFFFFF" />
        </symbol>
      </defs>
    </svg>
  );
}
