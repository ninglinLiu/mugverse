"use client";
import { useEffect, useState } from "react";

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [metrics, setMetrics] = useState({
    revenue7Days: 0,
    orders7Days: 0,
    aov: 0,
    revenue30Days: [],
    topProducts: []
  });

  useEffect(() => {
    const saved = sessionStorage.getItem("admin-ok");
    if (saved === "1") {
      setAuthed(true);
      fetchMetrics();
    }
  }, []);

  const fetchMetrics = async () => {
    try {
      // TODO: Implement actual API endpoints for metrics
      // For now, using mock data
      setMetrics({
        revenue7Days: 125000,
        orders7Days: 23,
        aov: 5434,
        revenue30Days: [],
        topProducts: []
      });
    } catch (error) {
      console.error("Failed to fetch metrics:", error);
    }
  };

  const handleLogin = () => {
    if (password === process.env.NEXT_PUBLIC_ADMIN_PASS) {
      sessionStorage.setItem("admin-ok", "1");
      setAuthed(true);
      fetchMetrics();
    } else {
      alert("パスワードが違います");
    }
  };

  if (!authed) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow-lg max-w-sm w-full mx-4">
          <h1 className="text-2xl font-playfair mb-6 text-center">管理ログイン</h1>
          <div className="space-y-4">
            <input
              className="w-full border border-cream rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sand"
              type="password"
              placeholder="パスワード"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
            />
            <button
              className="w-full bg-sand text-white py-3 rounded-lg hover:bg-sand/90 transition-colors"
              onClick={handleLogin}
            >
              ログイン
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-playfair">ダッシュボード</h1>
          <button
            onClick={() => {
              sessionStorage.removeItem("admin-ok");
              setAuthed(false);
            }}
            className="px-4 py-2 border border-cream rounded-lg hover:bg-cream/50 transition-colors"
          >
            ログアウト
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-cream">
            <h3 className="text-sm font-medium text-dark/60 mb-2">売上（7日）</h3>
            <p className="text-2xl font-bold text-dark">
              ¥{metrics.revenue7Days.toLocaleString()}
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-cream">
            <h3 className="text-sm font-medium text-dark/60 mb-2">注文数（7日）</h3>
            <p className="text-2xl font-bold text-dark">
              {metrics.orders7Days}件
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-cream">
            <h3 className="text-sm font-medium text-dark/60 mb-2">AOV</h3>
            <p className="text-2xl font-bold text-dark">
              ¥{metrics.aov.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-cream">
            <h3 className="text-lg font-semibold mb-4">売上推移（30日）</h3>
            <div className="h-64 flex items-center justify-center text-dark/60">
              <p>チャート実装予定</p>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-cream">
            <h3 className="text-lg font-semibold mb-4">人気商品 Top 5</h3>
            <div className="h-64 flex items-center justify-center text-dark/60">
              <p>チャート実装予定</p>
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-cream">
          <h3 className="text-lg font-semibold mb-4">最新20件の注文</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-cream">
                  <th className="text-left py-3 px-2">注文ID</th>
                  <th className="text-left py-3 px-2">日時</th>
                  <th className="text-left py-3 px-2">金額</th>
                  <th className="text-left py-3 px-2">支払い方法</th>
                  <th className="text-left py-3 px-2">ステータス</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-cream/50">
                  <td className="py-3 px-2">サンプルデータ</td>
                  <td className="py-3 px-2">-</td>
                  <td className="py-3 px-2">-</td>
                  <td className="py-3 px-2">-</td>
                  <td className="py-3 px-2">-</td>
                </tr>
              </tbody>
            </table>
            <p className="text-center py-8 text-dark/60">
              Supabase接続後に実データを表示
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}


