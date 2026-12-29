"use client";

import { useEffect, useState } from "react";
import styles from "./Catalog.module.css";
import type { Watch } from "@/lib/watch-validation";

interface CatalogProps {
  initialWatches?: Watch[];
}

export default function Catalog({ initialWatches }: CatalogProps) {
  const [watches, setWatches] = useState<Watch[]>(initialWatches ?? []);
  const [isLoading, setIsLoading] = useState(!initialWatches);
  const [error, setError] = useState<string | null>(null);
  const [selectedWatch, setSelectedWatch] = useState<Watch | null>(null);

  useState(initialWatches ?? []);

  useEffect(() => {
    if (initialWatches) return;
    let active = true;

    async function loadWatches() {
      try {
        setIsLoading(true);
        const res = await fetch("/api/watches", { cache: "no-store" });
        if (!res.ok) {
          throw new Error("Не удалось загрузить каталог");
        }
        const data: Watch[] = await res.json();
        if (active) {
          setWatches(data);
          setError(null);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Ошибка загрузки");
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    loadWatches();
    return () => {
      active = false;
    };
  }, [initialWatches]);

  useEffect(() => {
    if (!selectedWatch) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedWatch(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedWatch]);

  return (
    <section className={styles.catalogSection} id="catalog">
      <div className={styles.container}>
        <h1 className={styles.title}>Catalog</h1>
        {isLoading && <p>Загрузка часов...</p>}
        {error && <p role="alert">{error}</p>}
        {!isLoading && !error && watches.length === 0 && (
          <p>В каталоге пока нет часов.</p>
        )}

        {!isLoading && !error && watches.length > 0 && (
          <ul className={styles.grid}>
            {watches.map((watch) => (
              <li key={watch.id} className={styles.cardItem}>
                <button
                  type="button"
                  className={styles.card}
                  onClick={() => setSelectedWatch(watch)}
                >
                  <div className={styles.imageWrapper}>
                    <img
                      src={watch.image}
                      alt={watch.name}
                      className={styles.image}
                      onError={(e) => {
                        const img = e.currentTarget;
                        if (img.src.endsWith("/images/placeholder.svg")) return;
                        img.src = "/images/placeholder.svg";
                      }}
                    />
                  </div>

                  <div className={styles.cardBody}>
                    <h2 className={styles.watchName}>{watch.name}</h2>
                    <p className={styles.price}>${watch.price}</p>
                    <ul className={styles.specsList}>
                      {watch.shortSpecs.map((spec) => (
                        <li key={spec} className={styles.specItem}>
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {selectedWatch && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="watch-modal-title"
          onClick={() => setSelectedWatch(null)}
        >
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.closeBtn}
              aria-label="Close modal"
              onClick={() => setSelectedWatch(null)}
            >
              ×
            </button>

            <div className={styles.modalImageWrapper}>
              <img
                src={selectedWatch.image}
                alt={selectedWatch.name}
                className={styles.modalImage}
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.src.endsWith("/images/placeholder.svg")) return;
                  img.src = "/images/placeholder.svg";
                }}
              />
            </div>

            <div className={styles.modalBody}>
              <h2 id="watch-modal-title" className={styles.modalTitle}>
                {selectedWatch.name}
              </h2>
              <p className={styles.modalPrice}>${selectedWatch.price}</p>
              <p className={styles.modalDescription}>
                {selectedWatch.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
