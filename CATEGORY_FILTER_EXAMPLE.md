# Shop页面分类筛选器实现示例

## 使用六大类日文分类系统

### 1. 在Shop页面中导入分类系统

```typescript
// app/[locale]/shop/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { getAllCategories, CategoryKey, CATEGORY_LABEL_JA } from "@/lib/classify";
import ProductCard from "@/components/ProductCard";

export default function ShopPage() {
  const t = useTranslations();
  const [products, setProducts] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey | "all">("all");
  const [loading, setLoading] = useState(true);

  // 获取所有产品
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/api/products');
        const data = await response.json();
        setProducts(data.products || []);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // 获取所有分类
  const categories = getAllCategories();

  // 过滤产品
  const filteredProducts = selectedCategory === "all" 
    ? products 
    : products.filter(p => p.category === CATEGORY_LABEL_JA[selectedCategory]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-playfair font-bold mb-8">
        {t('shop.title')}
      </h1>

      {/* 分类筛选器 */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4">
          {t('filters.capacity.label')}
        </h3>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 rounded-lg border transition-colors ${
              selectedCategory === "all"
                ? 'bg-sand text-white border-sand'
                : 'bg-white text-dark border-gray-300 hover:border-sand'
            }`}
          >
            {t('filters.all')}
          </button>
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-4 py-2 rounded-lg border transition-colors ${
                selectedCategory === cat.key
                  ? 'bg-sand text-white border-sand'
                  : 'bg-white text-dark border-gray-300 hover:border-sand'
              }`}
            >
              <div className="text-left">
                <div className="font-semibold">{cat.label}</div>
                <div className="text-xs opacity-80">{cat.hint}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 产品列表 */}
      {loading ? (
        <div className="text-center py-12">
          <p>{t('shop.loading')}</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <p>{t('shop.noProducts')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} locale="ja" />
          ))}
        </div>
      )}
    </div>
  );
}
```

### 2. messages/ja.json 中的对应翻译

```json
{
  "filters": {
    "capacity": {
      "label": "容量で探す",
      "espresso": "エスプレッソ（60–100ml）",
      "cappuccino": "カプチーノ（150–180ml）",
      "latte": "ラテ（200–300ml）",
      "mug": "マグ（300–450ml）",
      "pourover": "ドリップ（200–300ml）",
      "tumbler": "タンブラー（300–500ml）"
    },
    "use": {
      "label": "用途で探す",
      "espresso": "エスプレッソ／短い抽出",
      "cappuccino": "カプチーノ／フォームミルク",
      "latte": "ラテ／ミルクコーヒー",
      "daily": "日常使い／オフィス",
      "pourover": "ハンドドリップ／香り重視",
      "travel": "外出携帯／保温・保冷"
    },
    "all": "すべて"
  }
}
```

### 3. Google Sheets 数据格式示例

| id    | name_ja              | description_ja                      | price | images                          | color      | capacity_ml | use_case            | origin | tags              |
|-------|---------------------|-------------------------------------|-------|---------------------------------|------------|-------------|---------------------|--------|-------------------|
| mv001 | 京都の釉薬マグ        | 京都の茶屋に着想を得た手作業の釉薬マグ | 2800  | /images/kyoto-1.jpg             | アイボリー  | 320         | ラテ                | 日本   | 手作業,ワビサビ    |
| mv002 | エスプレッソカップ    | 本格的なエスプレッソ用の小型カップ   | 2200  | /images/espresso-1.jpg          | ブラック   | 80          | エスプレッソ         | 日本   | 小型,濃縮          |
| mv003 | ドリップカップ        | ハンドドリップ専用の香り重視カップ   | 2600  | /images/drip-1.jpg              | ホワイト   | 250         | ハンドドリップ       | 日本   | 香り,ドリップ      |
| mv004 | タンブラー           | 外出用の保温保冷タンブラー           | 3200  | /images/tumbler-1.jpg           | ネイビー   | 400         | 外出                | 日本   | 保温,携帯          |

### 4. 分类逻辑说明

根据 `capacity_ml` 和 `use_case` 字段自动分类：

- **エスプレッソカップ** (60-100ml): 小型浓缩咖啡杯
- **カプチーノカップ** (150-180ml): 中型卡布奇诺杯
- **ラテカップ** (200-300ml): 拿铁杯（不包括手冲）
- **ドリップカップ** (200-300ml): 手冲咖啡杯（`use_case` 包含 "pour", "hand", "ドリップ"）
- **マグ** (300-450ml): 日常使用马克杯
- **タンブラー** (300-500ml): 旅行杯/保温杯

### 5. 高级筛选器组件示例

```typescript
// components/ProductFilters.tsx
"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { getAllCategories, CategoryKey } from "@/lib/classify";

interface ProductFiltersProps {
  onFilterChange: (filters: {
    category?: CategoryKey;
    color?: string;
    priceRange?: [number, number];
  }) => void;
}

export default function ProductFilters({ onFilterChange }: ProductFiltersProps) {
  const t = useTranslations('filters');
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey | undefined>();
  const [selectedColor, setSelectedColor] = useState<string | undefined>();

  const categories = getAllCategories();
  const colors = ["白", "アイボリー", "砂色", "ネイビー", "チャコール", "ブラウン"];

  const handleCategoryChange = (category: CategoryKey | undefined) => {
    setSelectedCategory(category);
    onFilterChange({ category, color: selectedColor });
  };

  const handleColorChange = (color: string | undefined) => {
    setSelectedColor(color);
    onFilterChange({ category: selectedCategory, color });
  };

  return (
    <div className="space-y-6">
      {/* 容量フィルター */}
      <div>
        <h3 className="font-semibold mb-3">{t('capacity.label')}</h3>
        <div className="space-y-2">
          <button
            onClick={() => handleCategoryChange(undefined)}
            className={`w-full text-left px-3 py-2 rounded border ${
              !selectedCategory ? 'bg-sand text-white' : 'bg-white hover:bg-gray-50'
            }`}
          >
            {t('all')}
          </button>
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => handleCategoryChange(cat.key)}
              className={`w-full text-left px-3 py-2 rounded border ${
                selectedCategory === cat.key ? 'bg-sand text-white' : 'bg-white hover:bg-gray-50'
              }`}
            >
              <div>
                <div className="font-medium">{cat.label}</div>
                <div className="text-xs opacity-75">{cat.hint}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 色フィルター */}
      <div>
        <h3 className="font-semibold mb-3">{t('color.label')}</h3>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleColorChange(undefined)}
            className={`px-3 py-1 rounded border text-sm ${
              !selectedColor ? 'bg-sand text-white' : 'bg-white hover:bg-gray-50'
            }`}
          >
            {t('all')}
          </button>
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => handleColorChange(color)}
              className={`px-3 py-1 rounded border text-sm ${
                selectedColor === color ? 'bg-sand text-white' : 'bg-white hover:bg-gray-50'
              }`}
            >
              {color}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
```

### 6. 使用示例

```typescript
// app/[locale]/shop/page.tsx
"use client";

import { useState, useEffect } from "react";
import ProductFilters from "@/components/ProductFilters";
import ProductCard from "@/components/ProductCard";
import { CategoryKey, CATEGORY_LABEL_JA } from "@/lib/classify";

export default function ShopPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [filters, setFilters] = useState<{
    category?: CategoryKey;
    color?: string;
  }>({});

  // 获取产品
  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data.products || []));
  }, []);

  // 应用过滤器
  const filteredProducts = products.filter(product => {
    if (filters.category && product.category !== CATEGORY_LABEL_JA[filters.category]) {
      return false;
    }
    if (filters.color && product.color !== filters.color) {
      return false;
    }
    return true;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* 侧边栏筛选器 */}
        <aside className="lg:col-span-1">
          <ProductFilters onFilterChange={setFilters} />
        </aside>

        {/* 产品列表 */}
        <main className="lg:col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} locale="ja" />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
```

## 总结

1. ✅ **分类系统**: `lib/classify.ts` 提供六大类日文分类
2. ✅ **API集成**: `app/api/products/route.ts` 自动应用分类
3. ✅ **筛选组件**: 可在Shop页面使用分类筛选器
4. ✅ **翻译支持**: `messages/ja.json` 包含所有日文标签
5. ✅ **Google Sheets**: 只需填写 `capacity_ml` 和 `use_case`，系统自动分类

**核心功能**: 根据容量和用途自动将商品分配到六大类别（エスプレッソカップ、カプチーノカップ、ラテカップ、ドリップカップ、マグ、タンブラー）


