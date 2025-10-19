import productsData from "@/data/products.json";
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";

interface Product {
  id: string;
  name_en: string;
  name_ja?: string;
  name_ko?: string;
  price: number;
  material: string;
  color: string;
  origin: string;
  images: string[];
  [key: string]: any;
}

interface RecommenderProps {
  baseProduct?: Product;
  locale?: string;
}

export default function RecommenderPlaceholder({ baseProduct, locale = "en" }: RecommenderProps) {
  // 防护性检查：如果 baseProduct 不存在，返回空组件
  if (!baseProduct) {
    return null;
  }

  // Calculate similarity scores based on material, color, and origin
  const recommendations = productsData.products
    .filter((p: any) => p.id !== baseProduct.id)
    .map((p: any) => ({
      product: p,
      score:
        (p.material === baseProduct.material ? 1 : 0) +
        (p.color === baseProduct.color ? 0.5 : 0) +
        (p.origin === baseProduct.origin ? 0.5 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.product);

  const getLocalizedName = (product: any) => {
    if (locale === "ja" && product.name_ja) return product.name_ja;
    if (locale === "ko" && product.name_ko) return product.name_ko;
    return product.name_en;
  };

  return (
    <div className="mt-12">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xs bg-sand/10 text-sand px-2 py-1 rounded-full font-medium">
          AI beta
        </span>
        <h3 className="text-xl font-playfair">You may also like</h3>
      </div>
      
      <div className="grid sm:grid-cols-3 gap-6">
        {recommendations.map((product: any) => (
          <Link
            key={product.id}
            href={`/${locale}/product/${product.id}`}
            className="group block border border-cream rounded-xl p-4 hover:shadow-lg hover:border-sand transition-all duration-300"
          >
            <div className="relative h-40 w-full mb-3 rounded-lg overflow-hidden bg-cream">
              <Image
                src={product.images[0]}
                alt={getLocalizedName(product)}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <h4 className="font-medium text-sm mb-1 group-hover:text-sand transition-colors">
              {getLocalizedName(product)}
            </h4>
            <p className="text-xs text-dark/60 mb-2">{product.material}</p>
            <p className="font-semibold text-sand">{formatPrice(product.price)}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}



