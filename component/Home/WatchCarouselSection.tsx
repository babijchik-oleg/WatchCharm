"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Watch } from "@/lib/watch-validation";
import styles from "./Home.module.css";

interface WatchCarouselSectionProps {
  id?: string;
  title: string;
  viewAllHref: string;
  viewAllLabel?: string;
  watches: Watch[];
  showDiscountBadge?: boolean;
  onSelectWatch?: (watch: Watch) => void;
}

const ITEMS_PER_PAGE = 4;

export default function WatchCarouselSection({
  id,
  title,
  viewAllHref,
  viewAllLabel = "Смотреть все",
  watches,
  showDiscountBadge = false,
  onSelectWatch,
}: WatchCarouselSectionProps) {
  const [page, setPage] = useState(0);

  const totalPages = Math.max(1, Math.ceil(watches.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages - 1);

  const visibleWatches = useMemo(() => {
    const start = safePage * ITEMS_PER_PAGE;
    return watches.slice(start, start + ITEMS_PER_PAGE);
  }, [watches, safePage]);

  const handlePrev = () => {
    setPage((prev) => (prev <= 0 ? totalPages - 1 : prev - 1));
  };

  const handleNext = () => {
    setPage((prev) => (prev >= totalPages - 1 ? 0 : prev + 1));
  };

  if (watches.length === 0) return null;

  return (
    <section id={id} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{title}</h2>
          <div className={styles.controls}>
            <Link href={viewAllHref} className={styles.viewAllLink}>
              {viewAllLabel}
            </Link>
            {totalPages > 1 && (
              <div className={styles.arrows} aria-label={`Пагинация: ${title}`}>
                <button
                  type="button"
                  onClick={handlePrev}
                  className={styles.arrowBtn}
                  aria-label="Предыдущие модели"
                >
                  ←
                </button>
                <span className={styles.pageIndicator}>
                  {safePage + 1} / {totalPages}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className={styles.arrowBtn}
                  aria-label="Следующие модели"
                >
                  →
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Desktop: 1 ряд с пагинацией; Mobile: горизонтальный скролл всех карточек */}
        <div className={styles.trackDesktop}>
          {visibleWatches.map((watch) => (
            <WatchCard
              key={watch.id}
              watch={watch}
              showDiscountBadge={showDiscountBadge}
              onSelectWatch={onSelectWatch}
            />
          ))}
        </div>

        <div className={styles.trackMobile}>
          {watches.map((watch) => (
            <div key={watch.id} className={styles.mobileSlide}>
              <WatchCard
                watch={watch}
                showDiscountBadge={showDiscountBadge}
                onSelectWatch={onSelectWatch}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WatchCard({
  watch,
  showDiscountBadge,
  onSelectWatch,
}: {
  watch: Watch;
  showDiscountBadge: boolean;
  onSelectWatch?: (watch: Watch) => void;
}) {
  const hasDiscount =
    showDiscountBadge &&
    typeof watch.oldPrice === "number" &&
    watch.oldPrice > watch.price;

  const discountPercent = hasDiscount
    ? Math.round(((watch.oldPrice! - watch.price) / watch.oldPrice!) * 100)
    : null;

  const content = (
    <>
      <div className={styles.imageBox}>
        {discountPercent !== null && (
          <span className={styles.discountBadge}>-{discountPercent}%</span>
        )}
        <img
          src={watch.image}
          alt={watch.name}
          className={styles.cardImage}
          onError={(e) => {
            const img = e.currentTarget;
            if (!img.src.endsWith("/images/placeholder.svg")) {
              img.src = "/images/placeholder.svg";
            }
          }}
        />
      </div>
      <div className={styles.cardMeta}>
        <h3 className={styles.cardTitle}>{watch.name}</h3>
        <div className={styles.priceRow}>
          <span className={styles.price}>{watch.price} €</span>
          {hasDiscount && (
            <span className={styles.oldPrice}>{watch.oldPrice} €</span>
          )}
        </div>
      </div>
    </>
  );

  if (onSelectWatch) {
    return (
      <button
        type="button"
        className={styles.card}
        onClick={() => onSelectWatch(watch)}
      >
        {content}
      </button>
    );
  }

  return (
    <Link
      href={`/catalog?search=${encodeURIComponent(watch.name)}`}
      className={styles.card}
    >
      {content}
    </Link>
  );
}
