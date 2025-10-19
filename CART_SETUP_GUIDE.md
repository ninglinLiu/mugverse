# MugVerse 購物車系統設定指南

## 🎯 已完成的更新

### 1. **購物車系統** ✅
- ✅ `components/cart/CartProvider.tsx` - 購物車狀態管理
- ✅ `components/CartIcon.tsx` - 購物車圖標（含數量徽標）
- ✅ `app/[locale]/cart/page.tsx` - 購物車頁面
- ✅ `app/[locale]/cart/CartClient.tsx` - 購物車客戶端組件

### 2. **商品詳情頁** ✅
- ✅ `app/[locale]/product/[id]/page.tsx` - 商品詳情（服務器組件）
- ✅ `app/[locale]/product/[id]/AddToCart.tsx` - 加入購物車按鈕

### 3. **更新的組件** ✅
- ✅ `components/Header.tsx` - 使用 CartIcon
- ✅ `components/ProductCard.tsx` - 鏈接到商品詳情頁
- ✅ `app/[locale]/layout.tsx` - 包裹 CartProvider

### 4. **API更新** ✅
- ✅ `app/api/order/create/route.ts` - 保存客戶信息

### 5. **數據庫** ✅
- ✅ `SUPABASE_SETUP.sql` - 完整的SQL設置腳本

---

## 🔧 設定步驟

### 步驟1: Supabase設定

1. 登錄 [Supabase](https://supabase.com)
2. 創建新項目或選擇現有項目
3. 進入 SQL Editor
4. 複製並執行 `SUPABASE_SETUP.sql` 中的SQL
5. 確認 `orders` 表已創建

### 步驟2: 環境變量設定

創建 `.env.local` 文件（項目根目錄）：

```env
# Site Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Google Sheets Integration
GOOGLE_SHEETS_JSON_URL=https://sheet.best/api/your-sheet-id

# Supabase Configuration
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Admin Authentication
NEXT_PUBLIC_ADMIN_PASS=your-admin-password

# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxx

# Google Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# External Payment Gateways
NEXT_PUBLIC_PAYPAY_CHECKOUT_URL=https://paypay.ne.jp/checkout
NEXT_PUBLIC_PINGPONG_PAYLINK_URL=https://pingpong.ne.jp/paylink
```

### 步驟3: 重啟服務器

```bash
# 停止服務器
taskkill /f /im node.exe

# 清理緩存
Remove-Item -Recurse -Force .next

# 重啟
npm run dev
```

---

## 🛒 購物車功能說明

### 功能列表

1. **加入購物車**
   - 在商品詳情頁點擊"カートに入れる"
   - 可調整數量
   - LocalStorage自動保存

2. **購物車頁面**
   - 查看所有已添加商品
   - 調整數量（+/-按鈕或直接輸入）
   - 刪除商品
   - 查看小計

3. **下單流程**
   - 填寫客戶信息（姓名、電話、郵箱、地址）
   - 選擇支付方式（Stripe/PayPay/PingPong）
   - 點擊"注文を確定する"
   - 創建訂單並跳轉到支付頁面

---

## 📱 用戶體驗流程

### 購物流程
```
1. 瀏覽商品（/ja/shop）
   ↓
2. 點擊商品卡片進入詳情（/ja/product/[id]）
   ↓
3. 選擇數量，點擊"カートに入れる"
   ↓
4. 點擊右上角購物車圖標（顯示數量徽標）
   ↓
5. 查看購物車（/ja/cart）
   ↓
6. 填寫客戶信息
   ↓
7. 選擇支付方式
   ↓
8. 點擊"注文を確定する"
   ↓
9. 跳轉到支付頁面（Stripe/PayPay/PingPong）
   ↓
10. 完成支付
```

---

## 🔍 API使用說明

### 創建訂單 API

**端點**: `POST /api/order/create`

**請求體**:
```json
{
  "items": [
    {
      "id": "mv001",
      "name": "京都の釉薬マグ",
      "price": 2800,
      "qty": 1
    }
  ],
  "amount": 2800,
  "payment_method": "stripe",
  "customer": {
    "name": "田中太郎",
    "phone": "090-1234-5678",
    "email": "tanaka@example.com",
    "address": "東京都千代田区1-1-1",
    "note": "午前中配達希望",
    "locale": "ja"
  }
}
```

**響應**:
```json
{
  "orderId": "550e8400-e29b-41d4-a716-446655440000"
}
```

---

## 🧪 測試清單

### 前端測試
- [ ] 商品卡片可點擊進入詳情頁
- [ ] 商品詳情頁顯示完整信息
- [ ] "カートに入れる"按鈕正常工作
- [ ] 右上角購物車圖標顯示正確數量
- [ ] 購物車頁面顯示所有商品
- [ ] 可調整商品數量（+/-/直接輸入）
- [ ] 可刪除商品
- [ ] 小計計算正確

### 表單驗證
- [ ] 必填項（姓名、郵箱、地址）驗證
- [ ] 郵箱格式驗證
- [ ] 支付方式選擇正常
- [ ] 提交時顯示"処理中..."

### API測試
```bash
# 測試商品API
curl http://localhost:3000/api/products

# 測試訂單創建
curl -X POST http://localhost:3000/api/order/create \
  -H "Content-Type: application/json" \
  -d '{
    "items": [{"id":"mv001","name":"テストマグ","price":2800,"qty":1}],
    "amount": 2800,
    "payment_method": "stripe",
    "customer": {"name":"田中太郎","email":"test@example.com","address":"東京都"}
  }'
```

### Supabase測試
1. 進入Supabase Dashboard
2. 查看 Table Editor → orders
3. 確認訂單已創建
4. 檢查 customer 欄位的JSON數據

---

## 🎨 購物車UI組件

### CartIcon（右上角）
```typescript
// 顯示購物車圖標 + 數量徽標
<CartIcon locale="ja" />
```

### AddToCart（商品詳情頁）
```typescript
// 數量選擇 + 加入購物車按鈕
<AddToCart p={product} />
```

### CartClient（購物車頁面）
```typescript
// 完整的購物車界面
<CartClient locale="ja" />
```

---

## 💡 進階功能建議

### 立即可擴展
1. **優惠券系統**: 在 CartClient 中添加優惠券輸入
2. **配送選項**: 添加快遞/標準配送選擇
3. **稅金計算**: 根據地址計算消費稅
4. **庫存檢查**: 在加入購物車時檢查庫存

### 中期擴展
1. **保存購物車**: 登錄用戶同步購物車到數據庫
2. **願望清單**: 添加收藏功能
3. **購物車提醒**: 未完成訂單的郵件提醒
4. **批量折扣**: 購買多件商品時的折扣

---

## 🐛 常見問題排查

### 問題1: 購物車圖標不顯示數量
**原因**: CartProvider未正確包裹
**解決**: 確認 `app/[locale]/layout.tsx` 中有 `<CartProvider locale={locale}>`

### 問題2: LocalStorage數據丟失
**原因**: 瀏覽器隱私模式或清除了緩存
**解決**: 正常使用，數據會自動保存

### 問題3: 訂單創建失敗
**原因**: Supabase配置錯誤
**解決**: 
- 檢查 `.env.local` 中的 Supabase 密鑰
- 確認 orders 表已創建
- 查看瀏覽器控制台錯誤信息

### 問題4: 支付跳轉失敗
**原因**: 環境變量未設置
**解決**: 
- 確認 `NEXT_PUBLIC_PAYPAY_CHECKOUT_URL` 等已設置
- 檢查 PayPay/PingPong 的實際URL

---

## 📊 數據流程圖

```
用戶操作                   前端狀態              後端API              數據庫
   |                        |                     |                    |
瀏覽商品 → ProductCard → (無狀態)
   |
點擊商品 → ProductPage → fetch /api/products
   |
加入購物車 → AddToCart → useCart().add() → LocalStorage
   |
查看購物車 → CartClient → useCart() → LocalStorage讀取
   |
填寫信息 → 表單輸入 → useState
   |
確認訂單 → placeOrder() → POST /api/order/create → Supabase
   |                                                      ↓
支付跳轉 → window.location → PayPay/PingPong/Stripe    orders表
   |
Webhook → /api/*/webhook → 更新status → orders.status='paid'
```

---

## ✅ 完成檢查清單

### 文件創建
- [x] `components/cart/CartProvider.tsx`
- [x] `components/CartIcon.tsx`
- [x] `app/[locale]/product/[id]/page.tsx`
- [x] `app/[locale]/product/[id]/AddToCart.tsx`
- [x] `app/[locale]/cart/page.tsx`
- [x] `app/[locale]/cart/CartClient.tsx`
- [x] `SUPABASE_SETUP.sql`

### 文件更新
- [x] `components/Header.tsx` - 使用 CartIcon
- [x] `components/ProductCard.tsx` - 鏈接到詳情頁
- [x] `app/[locale]/layout.tsx` - 包裹 CartProvider
- [x] `app/api/order/create/route.ts` - 保存客戶信息
- [x] `messages/ja.json` - 購物車翻譯

### 翻譯鍵
```json
{
  "cart": {
    "title": "カート",
    "empty": "カートは空です",
    "subtotal": "小計",
    "customer": "お客様情報",
    "name": "お名前",
    "phone": "電話番号",
    "email": "メールアドレス",
    "address": "お届け先住所",
    "note": "ご要望（任意）",
    "payment": "お支払い方法",
    "placeOrder": "注文を確定する",
    "success": "ご注文を受け付けました",
    "error": "エラーが発生しました"
  }
}
```

---

## 🚀 立即測試

### 測試步驟

1. **訪問首頁**
   ```
   http://localhost:3000/ja
   ```

2. **進入商品列表**
   ```
   http://localhost:3000/ja/shop
   ```

3. **點擊任意商品**
   - 查看商品詳情
   - 調整數量
   - 點擊"カートに入れる"

4. **查看購物車圖標**
   - 右上角應顯示數量徽標
   - 點擊進入購物車頁面

5. **測試購物車功能**
   - 調整數量
   - 刪除商品
   - 查看小計更新

6. **測試下單**
   - 填寫客戶信息
   - 選擇支付方式
   - 點擊"注文を確定する"
   - 查看Supabase中的訂單記錄

---

## 🎯 下一步擴展

### 優先級1（立即）
- [ ] 添加庫存檢查
- [ ] 配送費計算
- [ ] 訂單確認郵件
- [ ] 支付成功頁面

### 優先級2（本週）
- [ ] 訂單歷史查看
- [ ] 訂單狀態追蹤
- [ ] 退款流程
- [ ] 客戶評論系統

### 優先級3（未來）
- [ ] 會員系統
- [ ] 積分獎勵
- [ ] 推薦獎勵
- [ ] 訂閱服務

---

**最終更新**: 2024年12月16日  
**狀態**: ✅ 購物車系統完全集成並可用


