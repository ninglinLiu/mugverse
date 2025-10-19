import Image from "next/image";
import { notFound } from "next/navigation";
import AddToCart from "./AddToCart";
import { useTranslations } from "next-intl";
import RecommenderPlaceholder from "@/components/RecommenderPlaceholder";

async function getProduct(id: string) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const res = await fetch(`${baseUrl}/api/products`, { 
    next: { revalidate: 60 },
    cache: 'no-store'
  });
  
  if (!res.ok) {
    throw new Error('Failed to fetch products');
  }
  
  const { products } = await res.json();
  return products.find((p: any) => String(p.id) === String(id));
}

export default async function ProductPage({ params }: { params: { locale: string; id: string }}) {
  const p = await getProduct(params.id);
  const locale = params.locale;
  
  if (!p) {
    notFound();
  }

  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12 mb-16">
        {/* 商品画像 */}
        <div className="relative aspect-square rounded-xl overflow-hidden bg-cream">
          {p.images?.[0] ? (
            <Image 
              src={p.images[0]} 
              alt={p.name_ja || p.name_en || 'Product'} 
              fill
              className="object-cover" 
              priority
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">
              画像なし
            </div>
          )}
        </div>

        {/* 商品情報 */}
        <div>
          <div className="text-sm text-gray-500 mb-2">{p.category || 'カテゴリなし'}</div>
          <h1 className="text-4xl font-playfair font-bold mb-4">{p.name_ja || p.name_en || '商品名なし'}</h1>
          <div className="text-3xl font-bold mb-6">¥{Number(p.price || 0).toLocaleString("ja-JP")}</div>
          
          <p className="text-lg text-gray-700 mb-8">{p.description_ja || p.description_en || '商品説明なし'}</p>

          {/* 仕様 */}
          <div className="bg-cream/30 rounded-lg p-6 mb-8">
            <h3 className="font-semibold mb-4">仕様</h3>
            <dl className="space-y-2">
              <div className="flex justify-between">
                <dt className="text-gray-600">容量</dt>
                <dd className="font-medium">{p.capacity_ml || 'N/A'}ml</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">カラー</dt>
                <dd className="font-medium">{p.color || 'N/A'}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">素材</dt>
                <dd className="font-medium">{p.material || 'セラミック'}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">産地</dt>
                <dd className="font-medium">{p.origin || 'N/A'}</dd>
              </div>
              {p.use_case && (
                <div className="flex justify-between">
                  <dt className="text-gray-600">用途</dt>
                  <dd className="font-medium">{p.use_case}</dd>
                </div>
              )}
            </dl>
          </div>

          {/* カートに追加 */}
          <AddToCart p={p} />

          {/* タグ */}
          {p.tags && p.tags.length > 0 && (
            <div className="mt-6">
              <div className="flex flex-wrap gap-2">
                {p.tags.map((tag: string) => (
                  <span 
                    key={tag} 
                    className="px-3 py-1 bg-cream text-dark text-sm rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* AI推奨 */}
      <RecommenderPlaceholder baseProduct={p} locale={locale} />
    </main>
  );
}
