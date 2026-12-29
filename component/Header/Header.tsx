"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ACCOUNT_MENU,
  BRANDS,
  GENDER_FILTERS,
  WATCH_CATEGORIES,
} from "@/lib/navigation";
import styles from "./Header.module.css";

interface HeaderProps {
  wishlistCount?: number;
  cartTotal?: number;
}

export default function Header({
  wishlistCount = 0,
  cartTotal = 0,
}: HeaderProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);

  const formattedTotal = `${cartTotal.toFixed(2).replace(".", ",")}€`;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    router.push(`/catalog?search=${encodeURIComponent(q)}`);
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        accountRef.current &&
        !accountRef.current.contains(e.target as Node)
      ) {
        setIsAccountOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsAccountOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <header className={styles.header}>
      {/* Верхняя строка (Desktop + Mobile) */}
      <div className={styles.topRow}>
        <div className={styles.container}>
          <div className={styles.topRowInner}>
            {/* Логотип */}
            <Link href="/" className={styles.logo}>
              WatchCharm
            </Link>
            {/* Поиск (только Desktop в первой строке) */}
            <form
              onSubmit={handleSearch}
              className={`${styles.searchForm} ${styles.desktopSearch}`}
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Поиск по названию или модели..."
                className={styles.searchInput}
                aria-label="Поиск часов"
              />
              <button
                type="submit"
                className={styles.searchBtn}
                aria-label="Найти"
              >
                🔍
              </button>
            </form>

            {/* Контакты и рабочее время */}
            <div className={styles.contacts}>
              <a href="tel:+359888123456" className={styles.phone}>
                <span className={styles.iconOnly} aria-hidden="true">
                  📞
                </span>
                <span className={styles.contactText}>+359 888 123 456</span>
              </a>
              <span className={styles.hours}>Пн–Пт: 10:00–16:00</span>
            </div>

            {/* Правые действия: Аккаунт, Избранное, Корзина, Бургер */}
            <div className={styles.actions}>
              {/* Мой аккаунт */}
              <div className={styles.accountWrapper} ref={accountRef}>
                <button
                  type="button"
                  className={styles.actionBtn}
                  onClick={() => setIsAccountOpen((prev) => !prev)}
                  aria-expanded={isAccountOpen}
                  aria-haspopup="menu"
                >
                  <span aria-hidden="true">👤</span>
                  <span className={styles.actionLabel}>Мой аккаунт</span>
                </button>

                {isAccountOpen && (
                  <ul className={styles.accountDropdown} role="menu">
                    {ACCOUNT_MENU.map((item) => (
                      <li key={item.href} role="none">
                        <Link
                          href={item.href}
                          className={styles.dropdownLink}
                          role="menuitem"
                          onClick={() => setIsAccountOpen(false)}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {/* Избранное (скрыто на узком мобильном, переносится в аккаунт) */}
              <Link
                href="/wishlist"
                className={`${styles.actionBtn} ${styles.wishlistBtn}`}
                aria-label="Понравившиеся продукты"
              >
                <span aria-hidden="true">♡</span>
                {wishlistCount > 0 && (
                  <span className={styles.badge}>{wishlistCount}</span>
                )}
              </Link>

              {/* Корзина */}
              <Link
                href="/cart"
                className={styles.actionBtn}
                aria-label={`Корзина, сумма ${formattedTotal}`}
              >
                <span aria-hidden="true">🛒</span>
                <span className={styles.cartTotal}>{formattedTotal}</span>
              </Link>

              {/* Бургер (только Mobile) */}
              <button
                type="button"
                className={styles.burgerBtn}
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                aria-expanded={isMobileMenuOpen}
                aria-label="Открыть меню категорий"
              >
                {isMobileMenuOpen ? "✕" : "☰"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Мобильная строка поиска (ниже первой строки) */}
      <div className={styles.mobileSearchRow}>
        <div className={styles.container}>
          <form onSubmit={handleSearch} className={styles.searchForm}>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск по названию или модели..."
              className={styles.searchInput}
              aria-label="Поиск часов"
            />
            <button
              type="submit"
              className={styles.searchBtn}
              aria-label="Найти"
            >
              🔍
            </button>
          </form>
        </div>
      </div>

      {/* Вторая строка навигации (только Desktop) */}
      <nav className={styles.bottomRow} aria-label="Категории часов">
        <div className={styles.container}>
          <ul className={styles.navList}>
            <li className={styles.navItem}>
              <Link href="/catalog?sale=true" className={styles.saleLink}>
                Распродажа
              </Link>
            </li>

            {/* Марки (dropdown) */}
            <li className={styles.navItem}>
              <Link href="/catalog#brands" className={styles.navLink}>
                Марки ▾
              </Link>
              <div className={styles.simpleDropdown}>
                <ul className={styles.brandsGrid}>
                  {BRANDS.map((brand) => (
                    <li key={brand}>
                      <Link
                        href={`/catalog?brand=${encodeURIComponent(
                          brand.toLowerCase(),
                        )}`}
                        className={styles.dropdownLink}
                      >
                        {brand}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>

            <li className={styles.navItem}>
              <Link href="/catalog" className={styles.navLink}>
                Все продукты
              </Link>
            </li>

            {/* Мужские часы (mega-menu) */}
            <li className={styles.navItem}>
              <Link href="/catalog?gender=men" className={styles.navLink}>
                Мужские часы ▾
              </Link>
              <div className={styles.megaMenu}>
                {GENDER_FILTERS.map((group) => (
                  <div key={group.key} className={styles.megaColumn}>
                    <h4 className={styles.megaTitle}>{group.title}</h4>
                    <ul className={styles.megaList}>
                      {group.items.map((item) => (
                        <li key={item.value}>
                          <Link
                            href={`/catalog?gender=men&${group.key}=${item.value}`}
                            className={styles.dropdownLink}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </li>

            {/* Женские часы (mega-menu) */}
            <li className={styles.navItem}>
              <Link href="/catalog?gender=women" className={styles.navLink}>
                Женские часы ▾
              </Link>
              <div className={styles.megaMenu}>
                {GENDER_FILTERS.map((group) => (
                  <div key={group.key} className={styles.megaColumn}>
                    <h4 className={styles.megaTitle}>{group.title}</h4>
                    <ul className={styles.megaList}>
                      {group.items.map((item) => (
                        <li key={item.value}>
                          <Link
                            href={`/catalog?gender=women&${group.key}=${item.value}`}
                            className={styles.dropdownLink}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </li>

            {/* Категории (dropdown) */}
            <li className={styles.navItem}>
              <Link href="/catalog" className={styles.navLink}>
                Категории ▾
              </Link>
              <div className={styles.simpleDropdown}>
                <ul className={styles.categoriesGrid}>
                  {WATCH_CATEGORIES.map((cat) => (
                    <li key={cat.slug}>
                      <Link
                        href={`/catalog?category=${cat.slug}`}
                        className={styles.dropdownLink}
                      >
                        {cat.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </ul>
        </div>
      </nav>

      {/* Мобильное выпадающее меню */}
      {isMobileMenuOpen && (
        <nav className={styles.mobileDrawer} aria-label="Мобильное меню">
          <ul className={styles.mobileNavList}>
            <li>
              <Link
                href="/catalog?sale=true"
                onClick={() => setIsMobileMenuOpen(false)}
                className={styles.saleLink}
              >
                Распродажа
              </Link>
            </li>
            <li>
              <Link
                href="/catalog#brands"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Марки
              </Link>
            </li>
            <li>
              <Link href="/catalog" onClick={() => setIsMobileMenuOpen(false)}>
                Все продукты
              </Link>
            </li>
            <li>
              <Link
                href="/catalog?gender=men"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Мужские часы
              </Link>
            </li>
            <li>
              <Link
                href="/catalog?gender=women"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Женские часы
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
