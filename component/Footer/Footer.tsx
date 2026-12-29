"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CONTACT_INFO, IMPORTANT_INFO_LINKS } from "@/lib/footer-links";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.columns}>
          {/* Левая часть: логотип */}
          <div className={styles.brandColumn}>
            <Link href="/" className={styles.logo}>
              WatchCharm
            </Link>
          </div>
          {/* Колонка 1: Важная информация */}
          <div className={styles.column}>
            <h3 className={styles.heading}>Важная информация</h3>
            <ul className={styles.linkList}>
              {IMPORTANT_INFO_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Колонка 2: Свяжитесь с нами + Подпишитесь на нас в Инстаграм */}
          <div className={styles.column}>
            <h3 className={styles.heading}>Свяжитесь с нами</h3>

            <div className={styles.contactBlock}>
              <span className={styles.hours}>{CONTACT_INFO.hours}</span>
              <a href={CONTACT_INFO.phoneHref} className={styles.contactRow}>
                <span className={styles.icon} aria-hidden="true">
                  📞
                </span>
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>

            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className={styles.contactRow}
            >
              <span className={styles.icon} aria-hidden="true">
                ✉️
              </span>
              <span>{CONTACT_INFO.email}</span>
            </a>

            <div className={styles.socialBlock}>
              <h3 className={styles.heading}>Подпишитесь на нас</h3>
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                <svg
                  className={styles.instagramIcon}
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>

        {/* Нижняя строка под всеми колонками */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} WatchCharm. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
}
