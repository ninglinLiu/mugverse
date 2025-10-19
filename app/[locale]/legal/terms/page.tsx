import { useTranslations } from "next-intl";

export default function TermsPage() {
  const t = useTranslations('footer');

  return (
    <div className="py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl font-playfair mb-8">利用規約</h1>
        
        <div className="prose prose-lg max-w-none text-dark/80">
          <p className="text-sm text-dark/60 mb-8">
            最終更新日: 2024年1月1日
          </p>

          <h2 className="text-2xl font-playfair mb-4">第1条（適用範囲）</h2>
          <p className="mb-6">
            本利用規約は、当社が提供するセラミックコーヒーカップの販売サービス（以下「本サービス」）の利用条件を定めるものです。
            お客様が本サービスを利用することにより、本規約に同意したものとみなします。
          </p>

          <h2 className="text-2xl font-playfair mb-4">第2条（禁止事項）</h2>
          <p className="mb-4">お客様は以下の行為を禁止します：</p>
          <ul className="list-disc pl-6 mb-6">
            <li>虚偽の情報を提供する行為</li>
            <li>他の利用者に迷惑をかける行為</li>
            <li>法令に違反する行為</li>
            <li>当社の知的財産権を侵害する行為</li>
            <li>システムに不正アクセスする行為</li>
          </ul>

          <h2 className="text-2xl font-playfair mb-4">第3条（知的財産権）</h2>
          <p className="mb-6">
            本サービスに含まれるコンテンツ、デザイン、商標等の知的財産権は当社または正当な権利者に帰属します。
            お客様はこれらを無断で複製、転載、改変することはできません。
          </p>

          <h2 className="text-2xl font-playfair mb-4">第4条（商品の販売）</h2>
          <p className="mb-4">商品の販売について：</p>
          <ul className="list-disc pl-6 mb-6">
            <li>商品の在庫は限りがあります</li>
            <li>価格は予告なく変更する場合があります</li>
            <li>配送は日本国内のみとします</li>
            <li>商品の色や形状は実物と異なる場合があります</li>
          </ul>

          <h2 className="text-2xl font-playfair mb-4">第5条（免責事項）</h2>
          <p className="mb-6">
            当社は、本サービスの利用により生じた損害について、故意または重過失がある場合を除き、一切の責任を負いません。
            また、天災地変、戦争、テロ等の不可抗力による損害についても責任を負いません。
          </p>

          <h2 className="text-2xl font-playfair mb-4">第6条（準拠法・管轄）</h2>
          <p className="mb-6">
            本規約は日本法に準拠し、本サービスに関する紛争は、当社の本店所在地を管轄する裁判所を専属的合意管轄とします。
          </p>

          <h2 className="text-2xl font-playfair mb-4">第7条（規約の変更）</h2>
          <p className="mb-6">
            当社は必要に応じて本規約を変更することがあります。変更後の規約は、当サイトに掲載した時点から効力を生じるものとします。
          </p>

          <div className="bg-cream p-4 rounded-lg mt-8">
            <p><strong>お問い合わせ先:</strong> {process.env.CONTACT_EMAIL || "legal@mugverse.jp"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}


