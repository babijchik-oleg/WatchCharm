import { Suspense } from "react";
import HomePageClient from "@/component/Home/HomePageClient";
import { getHomeWatches } from "@/lib/home-watches";

async function HomeSections() {
  const { saleWatches, popularWatches } = await getHomeWatches();
  return (
    <HomePageClient saleWatches={saleWatches} popularWatches={popularWatches} />
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={<div style={{ padding: "48px 16px" }}>Загрузка...</div>}
    >
      <HomeSections />
    </Suspense>
  );
}
