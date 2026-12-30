import { connection } from "next/server";
import { getDb } from "@/lib/mongodb";
import type { Watch } from "@/lib/watch-validation";

export interface HomeWatchesData {
  saleWatches: Watch[];
  popularWatches: Watch[];
}

function mapWatchDoc(doc: Record<string, unknown>): Watch {
  return {
    id: String(doc._id ?? ""),
    name: String(doc.name ?? ""),
    price: Number(doc.price ?? 0),
    oldPrice: typeof doc.oldPrice === "number" ? doc.oldPrice : undefined,
    onSale: Boolean(doc.onSale),
    isBestseller: Boolean(doc.isBestseller),
    image: String(doc.image ?? "/images/placeholder.svg"),
    gallery: Array.isArray(doc.gallery) ? doc.gallery.map(String) : undefined,
    shortSpecs: Array.isArray(doc.shortSpecs) ? doc.shortSpecs.map(String) : [],
    description: String(doc.description ?? ""),
  };
}

export async function getHomeWatches(): Promise<HomeWatchesData> {
  await connection();
  const db = await getDb();
  const collection = db.collection("watches");

  const [saleDocs, popularDocs] = await Promise.all([
    collection.find({ onSale: true }).limit(12).toArray(),
    collection
      .find({ isBestseller: true })
      .sort({ _id: -1 })
      .limit(12)
      .toArray(),
  ]);

  let saleWatches = saleDocs.map((d) =>
    mapWatchDoc(d as Record<string, unknown>),
  );
  let popularWatches = popularDocs.map((d) =>
    mapWatchDoc(d as Record<string, unknown>),
  );

  // Fallback на первые товары из каталога, пока флаги проставлены не у всех
  if (saleWatches.length === 0 || popularWatches.length === 0) {
    const fallbackDocs = await collection.find({}).limit(12).toArray();
    const mapped = fallbackDocs.map((d) =>
      mapWatchDoc(d as Record<string, unknown>),
    );
    if (saleWatches.length === 0) saleWatches = mapped.slice(0, 8);
    if (popularWatches.length === 0) popularWatches = mapped.slice(0, 8);
  }

  return { saleWatches, popularWatches };
}
