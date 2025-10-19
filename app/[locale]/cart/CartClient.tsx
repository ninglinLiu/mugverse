"use client";
import { useCart } from "@/components/cart/CartProvider";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { Trash2, ShoppingBag } from "lucide-react";

export default function CartClient({ locale }: { locale: string }) {
  const t = useTranslations("cart");
  const { items, subtotal, setQty, remove, clear } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [pm, setPm] = useState<"stripe" | "paypay" | "pingpong">("paypay");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const placeOrder = async () => {
    if (!name || !email || !address) {
      alert("お名前、メールアドレス、住所を入力してください。");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("/api/order/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          amount: subtotal,
          payment_method: pm,
          customer: { name, phone, email, address, note, locale }
        })
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "注文に失敗しました");
      
      clear();
      alert(t("success"));
      
      // 決済方法に応じてリダイレクト
      if (pm === "paypay" && process.env.NEXT_PUBLIC_PAYPAY_CHECKOUT_URL) {
        window.location.href = `${process.env.NEXT_PUBLIC_PAYPAY_CHECKOUT_URL}?orderId=${data.orderId}&amount=${subtotal}`;
      } else if (pm === "pingpong" && process.env.NEXT_PUBLIC_PINGPONG_PAYLINK_URL) {
        window.location.href = `${process.env.NEXT_PUBLIC_PINGPONG_PAYLINK_URL}?orderId=${data.orderId}&amount=${subtotal}`;
      } else if (pm === "stripe") {
        // Stripe決済処理（既存のStripe統合を使用）
        const checkoutRes = await fetch("/api/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            items: items.map(item => ({
              name: item.name,
              price: item.price,
              quantity: item.qty,
            })),
            orderId: data.orderId,
          }),
        });
        const checkoutData = await checkoutRes.json();
        if (checkoutData.url) {
          window.location.href = checkoutData.url;
        } else {
          router.push(`/${locale}`);
        }
      } else {
        router.push(`/${locale}`);
      }
    } catch (e) {
      console.error(e);
      alert(t("error"));
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <main className="max-w-4xl mx-auto p-6 py-20 text-center">
        <ShoppingBag size={64} className="mx-auto text-gray-300 mb-4" />
        <h1 className="text-2xl font-semibold mb-2">{t("empty")}</h1>
        <p className="text-gray-600 mb-6">カートに商品がありません</p>
        <Link 
          href={`/${locale}/shop`}
          className="inline-block px-6 py-3 bg-sand text-white rounded-lg hover:bg-sand/90 transition-colors"
        >
          ショッピングを続ける
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto p-6 py-12">
      <h1 className="text-3xl font-playfair font-bold mb-8">{t("title")}</h1>
      
      <div className="grid md:grid-cols-3 gap-8">
        {/* カート商品リスト */}
        <section className="md:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="bg-white border rounded-lg p-4 flex gap-4">
              {/* 商品画像 */}
              {item.image && (
                <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-cream flex-shrink-0">
                  <Image 
                    src={item.image} 
                    alt={item.name} 
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              
              {/* 商品情報 */}
              <div className="flex-1">
                <h3 className="font-semibold mb-1">{item.name}</h3>
                <div className="text-sm text-gray-500 mb-2">
                  {item.category} {item.color && `・ ${item.color}`}
                  {item.capacity_ml && ` ・ ${item.capacity_ml}ml`}
                </div>
                <div className="text-lg font-medium">
                  ¥{(item.price * item.qty).toLocaleString("ja-JP")}
                </div>
              </div>

              {/* 数量調整 */}
              <div className="flex flex-col items-end justify-between">
                <button 
                  onClick={() => remove(item.id)} 
                  className="text-gray-400 hover:text-red-500 transition-colors"
                  aria-label="削除"
                >
                  <Trash2 size={18} />
                </button>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setQty(item.id, Math.max(1, item.qty - 1))}
                    className="w-8 h-8 border rounded hover:bg-gray-50"
                  >
                    -
                  </button>
                  <input 
                    type="number" 
                    min={1} 
                    value={item.qty} 
                    onChange={(e) => setQty(item.id, Math.max(1, Number(e.target.value || 1)))} 
                    className="w-16 border rounded px-2 py-1 text-center"
                  />
                  <button
                    onClick={() => setQty(item.id, item.qty + 1)}
                    className="w-8 h-8 border rounded hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* 注文情報入力 */}
        <section className="bg-white border rounded-xl p-6 h-fit sticky top-6">
          <h2 className="text-xl font-semibold mb-4">{t("customer")}</h2>
          
          <div className="space-y-3 mb-6">
            <div>
              <label className="text-sm text-gray-600 block mb-1">{t("name")} *</label>
              <input 
                className="w-full border rounded-lg px-3 py-2" 
                placeholder="山田太郎" 
                value={name} 
                onChange={e => setName(e.target.value)}
                required
              />
            </div>
            
            <div>
              <label className="text-sm text-gray-600 block mb-1">{t("phone")}</label>
              <input 
                className="w-full border rounded-lg px-3 py-2" 
                placeholder="090-1234-5678" 
                value={phone} 
                onChange={e => setPhone(e.target.value)}
              />
            </div>
            
            <div>
              <label className="text-sm text-gray-600 block mb-1">{t("email")} *</label>
              <input 
                type="email"
                className="w-full border rounded-lg px-3 py-2" 
                placeholder="example@email.com" 
                value={email} 
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
            
            <div>
              <label className="text-sm text-gray-600 block mb-1">{t("address")} *</label>
              <textarea 
                className="w-full border rounded-lg px-3 py-2" 
                placeholder="〒100-0001&#10;東京都千代田区..." 
                value={address} 
                onChange={e => setAddress(e.target.value)}
                rows={3}
                required
              />
            </div>
            
            <div>
              <label className="text-sm text-gray-600 block mb-1">{t("note")}</label>
              <textarea 
                className="w-full border rounded-lg px-3 py-2" 
                placeholder="配送時の要望など..." 
                value={note} 
                onChange={e => setNote(e.target.value)}
                rows={2}
              />
            </div>
          </div>

          {/* 支払い方法選択 */}
          <div className="mb-6">
            <div className="text-sm font-medium text-gray-700 mb-3">{t("payment")}</div>
            
            <label className="flex items-start gap-3 p-3 border rounded-lg mb-2 cursor-pointer hover:bg-gray-50 transition-colors">
              <input 
                type="radio" 
                name="pm" 
                checked={pm === "stripe"} 
                onChange={() => setPm("stripe")}
                className="mt-1"
              />
              <div>
                <div className="font-medium">{t("stripe")}</div>
                <div className="text-xs text-gray-500">Visa、Mastercard、JCB対応</div>
              </div>
            </label>
            
            <label className="flex items-start gap-3 p-3 border rounded-lg mb-2 cursor-pointer hover:bg-gray-50 transition-colors">
              <input 
                type="radio" 
                name="pm" 
                checked={pm === "paypay"} 
                onChange={() => setPm("paypay")}
                className="mt-1"
              />
              <div>
                <div className="font-medium">{t("paypay")}</div>
                <div className="text-xs text-gray-500">PayPayアプリで簡単決済</div>
              </div>
            </label>
            
            <label className="flex items-start gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
              <input 
                type="radio" 
                name="pm" 
                checked={pm === "pingpong"} 
                onChange={() => setPm("pingpong")}
                className="mt-1"
              />
              <div>
                <div className="font-medium">{t("pingpong")}</div>
                <div className="text-xs text-gray-500">PingPongアプリで簡単決済</div>
              </div>
            </label>
          </div>

          {/* 合計 */}
          <div className="border-t pt-4 mb-6">
            <div className="flex justify-between text-lg mb-2">
              <span className="text-gray-600">{t("subtotal")}</span>
              <span className="font-semibold">¥{subtotal.toLocaleString("ja-JP")}</span>
            </div>
            <div className="text-sm text-gray-500">
              配送料は注文確認時に計算されます
            </div>
          </div>

          {/* 注文ボタン */}
          <button
            onClick={placeOrder}
            disabled={loading || !name || !email || !address}
            className="w-full px-4 py-3 rounded-lg bg-black text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-800 transition-colors"
          >
            {loading ? "処理中..." : t("placeOrder")}
          </button>

          <div className="text-center mt-4">
            <Link 
              href={`/${locale}/shop`}
              className="text-sm text-sand hover:text-sand/80 transition-colors"
            >
              ← ショッピングを続ける
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}


