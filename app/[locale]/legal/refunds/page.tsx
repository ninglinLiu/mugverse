import { useTranslations } from "next-intl";

export default function RefundsPage() {
  const t = useTranslations('footer');

  return (
    <div className="py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl font-playfair mb-8">返品・返金ポリシー</h1>
        
        <div className="prose prose-lg max-w-none text-dark/80">
          <p className="text-sm text-dark/60 mb-8">
            最終更新日: 2024年1月1日
          </p>

          <h2 className="text-2xl font-playfair mb-4">返品受付条件</h2>
          <p className="mb-4">以下の条件を満たす場合に返品を受け付けます：</p>
          <ul className="list-disc pl-6 mb-6">
            <li>商品到着後14日以内</li>
            <li>未使用・未開封の状態</li>
            <li>商品に欠陥がある場合</li>
            <li>配送時の破損</li>
            <li>注文内容と異なる商品が届いた場合</li>
          </ul>

          <h2 className="text-2xl font-playfair mb-4">返品手続き</h2>
          <p className="mb-4">返品をご希望の場合は以下の手順でお手続きください：</p>
          <ol className="list-decimal pl-6 mb-6">
            <li>お問い合わせフォームまたはメールでご連絡</li>
            <li>返品理由と商品の写真を送信</li>
            <li>当社からの承認後、返品手続きをご案内</li>
            <li>指定の方法で商品を返送</li>
            <li>商品確認後、返金処理を実施</li>
          </ol>

          <h2 className="text-2xl font-playfair mb-4">返品送料</h2>
          <p className="mb-6">
            商品に欠陥がある場合や当社のミスによる場合は、返品送料は当社が負担いたします。
            お客様都合による返品の場合は、返品送料はお客様のご負担となります。
          </p>

          <h2 className="text-2xl font-playfair mb-4">破損時の対応</h2>
          <p className="mb-4">配送時の破損が確認された場合：</p>
          <ul className="list-disc pl-6 mb-6">
            <li>商品到着後48時間以内にご連絡ください</li>
            <li>破損状況の写真を送信してください</li>
            <li>代替商品の発送または全額返金いたします</li>
            <li>破損商品の回収は当社が行います</li>
          </ul>

          <h2 className="text-2xl font-playfair mb-4">返金方法・期間</h2>
          <p className="mb-4">返金について：</p>
          <ul className="list-disc pl-6 mb-6">
            <li>返金方法: ご利用の決済方法に応じて返金</li>
            <li>返金期間: 商品確認後3-7営業日</li>
            <li>クレジットカード: 次回請求書に反映</li>
            <li>PayPay/PingPong: 各サービスに応じて処理</li>
          </ul>

          <h2 className="text-2xl font-playfair mb-4">返品不可商品</h2>
          <p className="mb-4">以下の商品は返品をお受けできません：</p>
          <ul className="list-disc pl-6 mb-6">
            <li>お客様のご都合による返品</li>
            <li>商品到着後14日を経過した場合</li>
            <li>使用済み・汚損した商品</li>
            <li>お客様の不注意による破損</li>
            <li>特別注文・カスタム商品</li>
          </ul>

          <h2 className="text-2xl font-playfair mb-4">お問い合わせ</h2>
          <p className="mb-4">
            返品・返金に関するご質問は以下までご連絡ください：
          </p>
          <div className="bg-cream p-4 rounded-lg">
            <p><strong>メール:</strong> {process.env.CONTACT_EMAIL || "returns@mugverse.jp"}</p>
            <p><strong>受付時間:</strong> 平日 9:00-18:00</p>
            <p><strong>返品専用:</strong> returns@mugverse.jp</p>
          </div>
        </div>
      </div>
    </div>
  );
}


