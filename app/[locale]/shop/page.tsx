"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import productsData from "@/data/products.json";
import { SlidersHorizontal } from "lucide-react";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { getSeo } from "@/lib/seo";

type SortOption = "popularity" | "price-low" | "price-high" | "new";

const ShopPage = () => {
  const t = useTranslations('shop');
  const params = useParams();
  const locale = params.locale as string;
  
  const [selectedMaterial, setSelectedMaterial] = useState<string>("all");
  const [selectedColor, setSelectedColor] = useState<string>("all");
  const [selectedOrigin, setSelectedOrigin] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortOption>("popularity");
  const [showFilters, setShowFilters] = useState(false);

  // Extract unique filter values
  const materials = ["all", ...Array.from(new Set(productsData.products.map(p => p.material)))];
  const colors = ["all", ...Array.from(new Set(productsData.products.map(p => p.color)))];
  const origins = ["all", ...Array.from(new Set(productsData.products.map(p => p.origin)))];

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = productsData.products.filter(product => {
      const matchMaterial = selectedMaterial === "all" || product.material === selectedMaterial;
      const matchColor = selectedColor === "all" || product.color === selectedColor;
      const matchOrigin = selectedOrigin === "all" || product.origin === selectedOrigin;
      return matchMaterial && matchColor && matchOrigin;
    });

    // Sort
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "new":
        filtered.sort((a, b) => (b.new ? 1 : 0) - (a.new ? 1 : 0));
        break;
      case "popularity":
      default:
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return filtered;
  }, [selectedMaterial, selectedColor, selectedOrigin, sortBy]);

  return (
    <div className="py-12 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h1 className="text-5xl font-playfair mb-4">{t('title')}</h1>
          <p className="text-lg text-dark/60 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-64">
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden w-full flex items-center justify-center gap-2 bg-cream px-4 py-3 rounded-lg mb-4"
            >
              <SlidersHorizontal size={20} />
              {t('filters')}
            </button>

            <div className={`space-y-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
              {/* Material Filter */}
              <div className="bg-cream p-6 rounded-lg">
                <h3 className="font-semibold mb-4">{t('material')}</h3>
                <div className="space-y-2">
                  {materials.map(material => (
                    <label key={material} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="material"
                        value={material}
                        checked={selectedMaterial === material}
                        onChange={(e) => setSelectedMaterial(e.target.value)}
                        className="mr-2 accent-sand"
                      />
                      <span>{t(`filters.material.${material}`)}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Color Filter */}
              <div className="bg-cream p-6 rounded-lg">
                <h3 className="font-semibold mb-4">{t('color')}</h3>
                <div className="space-y-2">
                  {colors.map(color => (
                    <label key={color} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="color"
                        value={color}
                        checked={selectedColor === color}
                        onChange={(e) => setSelectedColor(e.target.value)}
                        className="mr-2 accent-sand"
                      />
                      <span>{t(`filters.color.${color}`)}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Origin Filter */}
              <div className="bg-cream p-6 rounded-lg">
                <h3 className="font-semibold mb-4">{t('origin')}</h3>
                <div className="space-y-2">
                  {origins.map(origin => (
                    <label key={origin} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="origin"
                        value={origin}
                        checked={selectedOrigin === origin}
                        onChange={(e) => setSelectedOrigin(e.target.value)}
                        className="mr-2 accent-sand"
                      />
                      <span>{t(`filters.origin.${origin}`)}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Reset Filters */}
              <button
                onClick={() => {
                  setSelectedMaterial("all");
                  setSelectedColor("all");
                  setSelectedOrigin("all");
                }}
                className="w-full bg-dark text-white py-2 rounded-lg hover:bg-dark/90 transition-colors"
              >
                {t('resetFilters')}
              </button>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Sort Bar */}
            <div className="flex justify-between items-center mb-8">
              <p className="text-dark/60">
                {t('showing')} {filteredProducts.length} {filteredProducts.length !== 1 ? t('products') : t('product')}
              </p>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-cream px-4 py-2 rounded-lg border-none outline-none cursor-pointer"
              >
                <option value="popularity">{t('mostPopular')}</option>
                <option value="new">{t('newArrivals')}</option>
                <option value="price-low">{t('priceLowHigh')}</option>
                <option value="price-high">{t('priceHighLow')}</option>
              </select>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                  >
                    <ProductCard product={product} locale={locale} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-2xl font-playfair text-dark/60 mb-4">{t('noProducts')}</p>
                <p className="text-dark/40">{t('tryAdjusting')}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopPage;



