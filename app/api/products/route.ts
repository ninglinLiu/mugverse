import { NextResponse } from "next/server";
import { toCategoryJa } from "@/lib/classify";
import productsData from "@/data/products.json";

export const revalidate = 60;

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const preview = searchParams.get("preview") === "1";
  const url = process.env.GOOGLE_SHEETS_JSON_URL;
  
  // 如果没有配置 Google Sheets URL，使用本地数据
  if (!url) {
    console.log("Using local products data");
    const products = productsData.products.map((p: any) => {
      const capacity = Number(p.capacity_ml || 0);
      const use = String(p.use_case || "");
      
      return {
        id: String(p.id),
        name_ja: p.name_ja,
        description_ja: p.description_ja,
        price: Number(p.price),
        images: p.images || [],
        color: p.color || "ホワイト",
        capacity_ml: capacity,
        use_case: use,
        category: toCategoryJa(capacity, use),
        origin: p.origin || "日本",
        tags: p.tags || [],
        material: p.material || "ceramic"
      };
    });

    return NextResponse.json({ products });
  }

  try {
    const res = await fetch(url, { 
      cache: preview ? "no-store" : "default" 
    });
    
    if (!res.ok) {
      throw new Error(`Failed to fetch from Google Sheets: ${res.status}`);
    }
    
    const rows = await res.json();

    const products = rows.map((r: any) => {
      const capacity = Number(r.capacity_ml || 0);
      const use = String(r.use_case || "");
      
      return {
        id: String(r.id),
        name_ja: r.name_ja,
        description_ja: r.description_ja,
        price: Number(r.price),
        images: String(r.images || "").split(",").map((s: string) => s.trim()).filter(Boolean),
        color: r.color || "ホワイト",
        capacity_ml: capacity,
        use_case: use,
        category: toCategoryJa(capacity, use), // ★ 六大类（日文）
        origin: r.origin || "日本",
        tags: (r.tags || "").split(",").map((s: string) => s.trim()).filter(Boolean),
        material: "ceramic"
      };
    });

    return NextResponse.json({ products });
  } catch (error) {
    console.error("Error fetching products from Google Sheets, falling back to local data:", error);
    
    // 如果 Google Sheets 失败，回退到本地数据
    const products = productsData.products.map((p: any) => {
      const capacity = Number(p.capacity_ml || 0);
      const use = String(p.use_case || "");
      
      return {
        id: String(p.id),
        name_ja: p.name_ja,
        description_ja: p.description_ja,
        price: Number(p.price),
        images: p.images || [],
        color: p.color || "ホワイト",
        capacity_ml: capacity,
        use_case: use,
        category: toCategoryJa(capacity, use),
        origin: p.origin || "日本",
        tags: p.tags || [],
        material: p.material || "ceramic"
      };
    });

    return NextResponse.json({ products });
  }
}
