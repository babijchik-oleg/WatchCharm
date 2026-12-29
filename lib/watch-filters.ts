import type { Filter, Sort } from "mongodb";
export interface WatchQueryParams {
  search?: string;
  brand?: string;
  category?: string;
  gender?: string;
  type?: string;
  color?: string;
  strap?: string;
  price?: string;
  sale?: string;
  sort?: string;
}
function escapeRegex(value: string): string {
  return value.replace(/[.*+?^{}()|[\]\\]/g, "\\&");
}
export function buildWatchQuery(params: WatchQueryParams): {
  filter: Filter<Record<string, unknown>>;
  sort: Sort;
} {
  const andConditions: Filter<Record<string, unknown>>[] = [];
  if (params.search?.trim()) {
    const regex = new RegExp(escapeRegex(params.search.trim()), "i");
    andConditions.push({
      $or: [
        { name: regex },
        { description: regex },
        { brand: regex },
        { shortSpecs: regex },
      ],
    });
  }
  if (params.brand?.trim()) {
    const brandRegex = new RegExp(escapeRegex(params.brand.trim()), "i");
    // Ищем и по отдельному полю brand, и в названии (удобно для текущих 15 документов)
    andConditions.push({
      $or: [{ brand: brandRegex }, { name: brandRegex }],
    });
  }
  if (params.category?.trim()) {
    const catRegex = new RegExp(escapeRegex(params.category.trim()), "i");
    andConditions.push({
      $or: [
        { category: catRegex },
        { categories: catRegex },
        { shortSpecs: catRegex },
        { description: catRegex },
      ],
    });
  }
  if (params.gender?.trim()) {
    const gender = params.gender.trim().toLowerCase();
    if (gender === "men" || gender === "women") {
      andConditions.push({
        gender: { $in: [gender, "unisex"] },
      });
    }
  }
  if (params.type?.trim()) {
    const typeRegex = new RegExp(escapeRegex(params.type.trim()), "i");
    andConditions.push({
      $or: [
        { type: typeRegex },
        { shortSpecs: typeRegex },
        { description: typeRegex },
      ],
    });
  }
  if (params.color?.trim()) {
    const colorRegex = new RegExp(escapeRegex(params.color.trim()), "i");
    andConditions.push({
      $or: [{ color: colorRegex }, { description: colorRegex }],
    });
  }
  if (params.strap?.trim()) {
    const strapRegex = new RegExp(escapeRegex(params.strap.trim()), "i");
    andConditions.push({
      $or: [
        { strapMaterial: strapRegex },
        { shortSpecs: strapRegex },
        { description: strapRegex },
      ],
    });
  }
  if (params.sale === "true" || params.sort === "sale") {
    andConditions.push({ onSale: true });
  }
  if (params.price?.trim()) {
    const [minStr, maxStr] = params.price.split("-");
    const priceFilter: Record<string, number> = {};
    const min = Number(minStr);
    if (Number.isFinite(min) && min >= 0) {
      priceFilter.$gte = min;
    }

    if (maxStr && maxStr !== "max") {
      const max = Number(maxStr);
      if (Number.isFinite(max) && max > 0) {
        priceFilter.$lte = max;
      }
    }

    if (Object.keys(priceFilter).length > 0) {
      andConditions.push({ price: priceFilter });
    }
  }
  const filter: Filter<Record<string, unknown>> =
    andConditions.length > 0 ? { $and: andConditions } : {};
  let sort: Sort = { _id: -1 };
  switch (params.sort) {
    case "bestsellers":
      sort = { isBestseller: -1, _id: -1 };
      break;
    case "newest":
      sort = { createdAt: -1, _id: -1 };
      break;
    case "price_asc":
      sort = { price: 1 };
      break;
    case "price_desc":
      sort = { price: -1 };
      break;
    default:
      break;
  }
  return { filter, sort };
}
