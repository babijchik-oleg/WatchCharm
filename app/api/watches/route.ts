import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { validateWatchPayload, type Watch } from "@/lib/watch-validation";
import { buildWatchQuery } from "@/lib/watch-filters";

export async function GET(request: NextRequest) {
  try {
    const sp = request.nextUrl.searchParams;
    const { filter, sort } = buildWatchQuery({
      search: sp.get("search") ?? undefined,
      brand: sp.get("brand") ?? undefined,
      category: sp.get("category") ?? undefined,
      gender: sp.get("gender") ?? undefined,
      type: sp.get("type") ?? undefined,
      color: sp.get("color") ?? undefined,
      strap: sp.get("strap") ?? undefined,
      price: sp.get("price") ?? undefined,
      sale: sp.get("sale") ?? undefined,
      sort: sp.get("sort") ?? undefined,
    });

    const db = await getDb();
    const docs = await db
      .collection("watches")
      .find(filter)
      .sort(sort)
      .toArray();

    const watches: Watch[] = docs.map((doc) => ({
      id: doc._id.toString(),
      name: String(doc.name ?? ""),
      price: Number(doc.price ?? 0),
      image: String(doc.image ?? ""),
      shortSpecs: Array.isArray(doc.shortSpecs)
        ? doc.shortSpecs.map(String)
        : [],
      description: String(doc.description ?? ""),
    }));

    return NextResponse.json(watches, { status: 200 });
  } catch (error) {
    console.error("GET /api/watches error:", error);
    return NextResponse.json(
      { error: "Не удалось загрузить каталог часов" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validation = validateWatchPayload(body);
    if (!validation.valid || !validation.data) {
      return NextResponse.json(
        { error: "Ошибка валидации", details: validation.errors },
        { status: 400 },
      );
    }

    const db = await getDb();
    const result = await db.collection("watches").insertOne(validation.data);

    const created: Watch = {
      id: result.insertedId.toString(),
      ...validation.data,
    };

    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error("POST /api/watches error:", error);
    return NextResponse.json(
      { error: "Не удалось сохранить часы" },
      { status: 500 },
    );
  }
}
