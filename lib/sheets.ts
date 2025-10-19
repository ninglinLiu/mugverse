import { toCategoryJa } from "./classify";

export async function fetchProducts({ preview = false }: { preview?: boolean } = {}) {
  const url = process.env.GOOGLE_SHEETS_JSON_URL;
  if (!url) {
    throw new Error("GOOGLE_SHEETS_JSON_URL is not set");
  }

  const res = await fetch(url, { 
    cache: preview ? "no-store" : "default" 
  });
  
  if (!res.ok) {
    throw new Error(`Failed to fetch products: ${res.status}`);
  }
  
  const rows = await res.json();

  return rows.map((r: any) => {
    const capacity = Number(r.capacity_ml || 0);
    const use = String(r.use_case || "");
    
    return {
      id: String(r.id),
      name_ja: r.name_ja,
      description_ja: r.description_ja,
      price: Number(r.price),
      images: String(r.images || "")
        .split(",")
        .map((s: string) => s.trim())
        .filter(Boolean),
      color: r.color || "ホワイト",
      capacity_ml: capacity,
      use_case: use,
      category: toCategoryJa(capacity, use), // ★ 六大类（日文）
      origin: r.origin || "日本",
      tags: (r.tags || "")
        .split(",")
        .map((s: string) => s.trim())
        .filter(Boolean),
      material: "ceramic"
    };
  });
}
