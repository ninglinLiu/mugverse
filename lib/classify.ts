// lib/classify.ts
export type CategoryKey =
  | "espresso"   // 60–100 ml
  | "cappuccino" // 150–180 ml
  | "latte"      // 200–300 ml
  | "mug"        // 300–450 ml
  | "pourover"   // 200–300 ml (hand drip)
  | "tumbler";   // 300–500 ml

export const CATEGORY_LABEL_JA: Record<CategoryKey, string> = {
  espresso:  "エスプレッソカップ",
  cappuccino:"カプチーノカップ",
  latte:     "ラテカップ",
  mug:       "マグ",
  pourover:  "ドリップカップ",
  tumbler:   "タンブラー（トラベルマグ）"
};

export const CATEGORY_HINT_JA: Record<CategoryKey, string> = {
  espresso:  "エスプレッソ／短い抽出",
  cappuccino:"カプチーノ／フォームミルク",
  latte:     "ラテ／ミルクコーヒー",
  mug:       "日常使い／オフィス",
  pourover:  "ハンドドリップ／香り重視",
  tumbler:   "外出携帯／保温・保冷"
};

export function classifyByCapacityAndUse(capacity_ml: number, use_case?: string): CategoryKey {
  const use = (use_case || "").toLowerCase();

  if (capacity_ml >= 60 && capacity_ml <= 100) return "espresso";
  if (capacity_ml >= 150 && capacity_ml <= 180) return "cappuccino";
  if (capacity_ml >= 200 && capacity_ml <= 300) {
    if (use.includes("pour") || use.includes("hand") || use.includes("ドリップ") || use.includes("hand drip")) {
      return "pourover";
    }
    return "latte";
  }
  if (capacity_ml >= 300 && capacity_ml <= 450) return "mug";
  if (capacity_ml >= 300 && capacity_ml <= 500) return "tumbler";
  // fallback
  return capacity_ml <= 120 ? "espresso" : "mug";
}

// 既存 API マッピングヘルパー
export function toCategoryJa(capacity_ml: number, use_case?: string): string {
  const key = classifyByCapacityAndUse(capacity_ml, use_case);
  return CATEGORY_LABEL_JA[key];
}

// カテゴリキーからヒントテキストを取得
export function getCategoryHint(categoryKey: CategoryKey): string {
  return CATEGORY_HINT_JA[categoryKey];
}

// 容量範囲を取得
export function getCapacityRange(categoryKey: CategoryKey): { min: number; max: number } {
  const ranges: Record<CategoryKey, { min: number; max: number }> = {
    espresso: { min: 60, max: 100 },
    cappuccino: { min: 150, max: 180 },
    latte: { min: 200, max: 300 },
    pourover: { min: 200, max: 300 },
    mug: { min: 300, max: 450 },
    tumbler: { min: 300, max: 500 },
  };
  return ranges[categoryKey];
}

// すべてのカテゴリを取得
export function getAllCategories(): Array<{ key: CategoryKey; label: string; hint: string }> {
  return Object.keys(CATEGORY_LABEL_JA).map((key) => ({
    key: key as CategoryKey,
    label: CATEGORY_LABEL_JA[key as CategoryKey],
    hint: CATEGORY_HINT_JA[key as CategoryKey],
  }));
}
