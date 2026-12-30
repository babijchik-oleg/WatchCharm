"use client";

import Link from "next/link";
import type { Watch } from "@/lib/watch-validation";
import WatchCarouselSection from "./WatchCarouselSection";
import styles from "./Home.module.css";

interface HomePageClientProps {
  saleWatches: Watch[];
  popularWatches: Watch[];
}

export default function HomePageClient({
  saleWatches,
  popularWatches,
}: HomePageClientProps) {
  return (
    <div className={styles.page}>
      {/* 1. Hero */}
      <section className={styles.hero} aria-label="Главный баннер">
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>WatchCharm — часы твоей мечты!</h1>
          <div className={styles.heroActions}>
            <Link href="/catalog" className={styles.primaryCta}>
              Перейти в каталог
            </Link>
            <Link href="/catalog?sale=true" className={styles.secondaryCta}>
              Смотреть распродажу
            </Link>
          </div>
        </div>
      </section>
      {/* 2. Распродажа */}
      <WatchCarouselSection
        id="sale"
        title="Распродажа"
        viewAllHref="/catalog?sale=true"
        watches={saleWatches}
        showDiscountBadge
      />

      {/* 3. Самые популярные модели */}
      <WatchCarouselSection
        id="popular"
        title="Популярные модели"
        viewAllHref="/catalog?sort=bestsellers"
        watches={popularWatches}
      />
    </div>
  );
}
