import { useTranslations } from "next-intl";

export default function CookiesPage() {
  const t = useTranslations('footer');

  return (
    <div className="py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl font-playfair mb-8">クッキーポリシー</h1>
        
        <div className="prose prose-lg max-w-none text-dark/80">
          <p className="text-sm text-dark/60 mb-8">
            最終更新日: 2024年1月1日
          </p>

          <h2 className="text-2xl font-playfair mb-4">クッキーとは</h2>
          <p className="mb-6">
            クッキー（Cookie）は、ウェブサイトがお客様のブラウザに保存する小さなテキストファイルです。
            これにより、サイトの利用状況を記録し、より良いサービスを提供することができます。
          </p>

          <h2 className="text-2xl font-playfair mb-4">クッキーの種類</h2>
          
          <h3 className="text-xl font-semibold mb-3">必須クッキー</h3>
          <p className="mb-4">サイトの基本機能に必要なクッキーです：</p>
          <ul className="list-disc pl-6 mb-6">
            <li>セッション管理</li>
            <li>ショッピングカート機能</li>
            <li>セキュリティ機能</li>
            <li>言語設定</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">解析クッキー</h3>
          <p className="mb-4">サイトの利用状況を分析するクッキーです：</p>
          <ul className="list-disc pl-6 mb-6">
            <li>Google Analytics（ページビュー、滞在時間等）</li>
            <li>サイトパフォーマンス測定</li>
            <li>ユーザー行動分析</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">マーケティングクッキー</h3>
          <p className="mb-4">広告配信やマーケティングに使用するクッキーです：</p>
          <ul className="list-disc pl-6 mb-6">
            <li>リターゲティング広告</li>
            <li>パーソナライズされたコンテンツ</li>
            <li>ソーシャルメディア連携</li>
          </ul>

          <h2 className="text-2xl font-playfair mb-4">クッキーの管理</h2>
          
          <h3 className="text-xl font-semibold mb-3">ブラウザ設定での管理</h3>
          <p className="mb-4">お客様のブラウザでクッキーを管理できます：</p>
          <ul className="list-disc pl-6 mb-6">
            <li>Chrome: 設定 → プライバシーとセキュリティ → クッキーと他のサイトデータ</li>
            <li>Firefox: 設定 → プライバシーとセキュリティ → クッキーとサイトデータ</li>
            <li>Safari: 環境設定 → プライバシー → クッキーとウェブサイトデータ</li>
            <li>Edge: 設定 → クッキーとサイトのアクセス許可</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3">サイト内での管理</h3>
          <p className="mb-6">
            当サイトでは、ページ下部のクッキー同意バナーで解析クッキーの使用を選択できます。
            「必須のみ」を選択した場合、解析クッキーは使用されません。
          </p>

          <h2 className="text-2xl font-playfair mb-4">第三者サービス</h2>
          <p className="mb-4">当サイトでは以下の第三者サービスを使用しています：</p>
          <ul className="list-disc pl-6 mb-6">
            <li>Google Analytics - ウェブサイト分析</li>
            <li>Google Fonts - フォント配信</li>
            <li>Vercel - ホスティングサービス</li>
            <li>Stripe - 決済処理</li>
          </ul>

          <h2 className="text-2xl font-playfair mb-4">クッキーの無効化の影響</h2>
          <p className="mb-6">
            クッキーを無効にした場合、サイトの一部機能が正常に動作しない可能性があります。
            必須クッキーを無効にすると、ショッピングカートやログイン機能が使用できなくなります。
          </p>

          <h2 className="text-2xl font-playfair mb-4">お問い合わせ</h2>
          <p className="mb-4">
            クッキーに関するご質問は以下までご連絡ください：
          </p>
          <div className="bg-cream p-4 rounded-lg">
            <p><strong>メール:</strong> {process.env.CONTACT_EMAIL || "privacy@mugverse.jp"}</p>
            <p><strong>件名:</strong> クッキーポリシーに関するお問い合わせ</p>
          </div>
        </div>
      </div>
    </div>
  );
}


