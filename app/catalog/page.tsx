import { Suspense } from "react";
import { connection } from "next/server";
import Catalog from "@/component/Catalog/Catalog";
import { getDb } from "@/lib/mongodb";
import { buildWatchQuery, type WatchQueryParams } from "@/lib/watch-filters";
import type { Watch } from "@/lib/watch-validation";

type RawSearchParams = Record<string, string | string[] | undefined>;

function firstValue(val: string | string[] | undefined): string | undefined {
  if (Array.isArray(val)) return val[0];
  return val;
}

async function getWatches(params: WatchQueryParams): Promise<Watch[]> {
  await connection();
  const { filter, sort } = buildWatchQuery(params);
  const db = await getDb();
  const docs = await db.collection("watches").find(filter).sort(sort).toArray();

  return docs.map((doc) => ({
    id: doc._id.toString(),
    name: String(doc.name ?? ""),
    price: Number(doc.price ?? 0),
    image: String(doc.image ?? ""),
    shortSpecs: Array.isArray(doc.shortSpecs) ? doc.shortSpecs.map(String) : [],
    description: String(doc.description ?? ""),
  }));
}

async function CatalogContent({
  searchParamsPromise,
}: {
  searchParamsPromise: Promise<RawSearchParams>;
}) {
  const raw = await searchParamsPromise;

  const params: WatchQueryParams = {
    search: firstValue(raw.search),
    brand: firstValue(raw.brand),
    category: firstValue(raw.category),
    gender: firstValue(raw.gender),
    type: firstValue(raw.type),
    color: firstValue(raw.color),
    strap: firstValue(raw.strap),
    price: firstValue(raw.price),
    sale: firstValue(raw.sale),
    sort: firstValue(raw.sort),
  };

  const watches = await getWatches(params);
  const filterKey = JSON.stringify(params);

  return <Catalog key={filterKey} initialWatches={watches} />;
}

export default function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  return (
    <main>
      <Suspense fallback={<p>Загрузка часов...</p>}>
        <CatalogContent searchParamsPromise={searchParams} />
      </Suspense>
    </main>
  );
}
