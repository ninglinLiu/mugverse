"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye } from "lucide-react";
import { useState } from "react";

interface Product {
  id: string;
  name_ja: string;
  price: number;
  material?: string;
  capacity_ml?: number;
  images: string[];
  category?: string;
  color?: string;
  [key: string]: any;
}

interface ProductCardProps {
  product: Product;
  locale: string;
}

const ProductCard = ({ product: p, locale }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/${locale}/product/${p.id}`} className="block">
        <div className="relative aspect-square bg-cream rounded-lg overflow-hidden mb-4">
          {p.images?.[0] && (
            <Image
              src={p.images[0]}
              alt={p.name_ja}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
          )}

          {/* Quick View Overlay */}
          {isHovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-dark/40 flex items-center justify-center"
            >
              <div className="bg-white px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium">
                <Eye size={16} />
                クイックビュー
              </div>
            </motion.div>
          )}
        </div>

        <div className="space-y-1">
          <div className="text-sm text-gray-500">{p.category}</div>
          <h3 className="font-medium text-dark group-hover:text-sand transition-colors line-clamp-2">
            {p.name_ja}
          </h3>
          {p.capacity_ml && (
            <p className="text-sm text-dark/60">{p.capacity_ml}ml {p.color && `・ ${p.color}`}</p>
          )}
          <p className="font-semibold text-lg">¥{Number(p.price).toLocaleString("ja-JP")}</p>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
