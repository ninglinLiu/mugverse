import { useTranslations } from "next-intl";

export default function PrivacyPolicyPage() {
  const t = useTranslations('footer');

  return (
    <div className="py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl font-playfair mb-8">個人情報保護方針</h1>
        
        <div className="prose prose-lg max-w-none text-dark/80">
          <p className="text-sm text-dark/60 mb-8">
            最終更新日: 2024年1月1日
          </p>

          <h2 className="text-2xl font-playfair mb-4">1. 収集する情報</h2>
          <p className="mb-4">
            当社は以下の個人情報を収集いたします：
          </p>
          <ul className="list-disc pl-6 mb-6">
            <li>氏名・メールアドレス</li>
            <li>配送先住所・電話番号</li>
            <li>注文情報・決済メタデータ</li>
            <li>サイト利用状況・アクセスログ</li>
          </ul>

          <h2 className="text-2xl font-playfair mb-4">2. 利用目的</h2>
          <p className="mb-4">
            収集した個人情報は以下の目的で利用いたします：
          </p>
          <ul className="list-disc pl-6 mb-6">
            <li>商品の配送・契約履行</li>
            <li>サイト改善・サービス向上</li>
            <li>カスタマーサポート</li>
            <li>法令遵守・法的義務の履行</li>
          </ul>

          <h2 className="text-2xl font-playfair mb-4">3. 第三者提供</h2>
          <p className="mb-4">
            以下の場合を除き、個人情報を第三者に提供することはありません：
          </p>
          <ul className="list-disc pl-6 mb-6">
            <li>決済処理: PayPay、PingPong、Stripe</li>
            <li>配送業者: 日本郵便、ヤマト運輸等</li>
            <li>ホスティング: Vercel、Cloudflare</li>
            <li>解析サービス: Google Analytics（同意時のみ）</li>
            <li>法令に基づく場合</li>
          </ul>

          <h2 className="text-2xl font-playfair mb-4">4. 国際移転・保管期間</h2>
          <p className="mb-4">
            個人情報は日本国内で保管し、必要最小限の期間のみ保持いたします。
            注文情報は法律に基づき7年間保管いたします。
          </p>

          <h2 className="text-2xl font-playfair mb-4">5. 安全管理措置</h2>
          <p className="mb-4">
            個人情報の漏洩・滅失・毀損を防止するため、適切な技術的・組織的安全管理措置を講じています。
          </p>

          <h2 className="text-2xl font-playfair mb-4">6. お客様の権利</h2>
          <p className="mb-4">
            お客様は以下の権利を有します：
          </p>
          <ul className="list-disc pl-6 mb-6">
            <li>個人情報の開示請求</li>
            <li>個人情報の訂正・削除</li>
            <li>利用停止・消去</li>
            <li>第三者提供の停止</li>
          </ul>

          <h2 className="text-2xl font-playfair mb-4">7. お問い合わせ</h2>
          <p className="mb-4">
            個人情報に関するお問い合わせは以下までご連絡ください：
          </p>
          <div className="bg-cream p-4 rounded-lg">
            <p><strong>連絡先:</strong> {process.env.CONTACT_EMAIL || "privacy@mugverse.jp"}</p>
            <p><strong>住所:</strong> {process.env.COMPANY_ADDRESS || "東京都渋谷区..."}</p>
          </div>
        </div>
      </div>
    </div>
  );
}


