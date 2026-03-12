import { TrendingDown, Clock, Database, Layers } from 'lucide-react';

export function Moat() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">极简组织架构与高维竞争护城河</h2>
        </div>

        <div className="grid md:grid-cols-12 gap-8">
          {/* Cost Savings */}
          <div className="md:col-span-4 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
            <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center mb-6">
              <TrendingDown className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-6">人力成本归零化</h3>
            
            <div className="space-y-6">
              <div>
                <div className="text-sm text-slate-500 mb-1">传统营销团队 (文案+美工+排版+运营+客服)</div>
                <div className="text-2xl font-bold text-slate-900 line-through decoration-red-500/50">44,000元/月</div>
              </div>
              
              <div className="pt-6 border-t border-slate-100">
                <div className="text-sm text-emerald-600 font-medium mb-1">AI自动化团队 (统筹+客服)</div>
                <div className="text-3xl font-bold text-emerald-600">15,000元/月</div>
              </div>

              <div className="bg-emerald-50 text-emerald-700 px-4 py-3 rounded-xl text-sm font-bold text-center border border-emerald-100">
                节省 66% 人力成本！
              </div>
            </div>
          </div>

          {/* Moats */}
          <div className="md:col-span-8 grid sm:grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <Clock className="w-8 h-8 text-blue-500 mb-4" />
              <h4 className="font-bold text-slate-900 mb-2">第一重：全天候在线壁垒</h4>
              <div className="text-sm space-y-2 mt-4">
                <p className="text-slate-500"><span className="text-slate-400">竞品：</span>人工追热点 → 1-2天后才发</p>
                <p className="text-slate-900 font-medium"><span className="text-blue-600">我们：</span>AI自动追热点 → 当天发布</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <Layers className="w-8 h-8 text-indigo-500 mb-4" />
              <h4 className="font-bold text-slate-900 mb-2">第二重：复利沉淀壁垒</h4>
              <div className="text-sm space-y-2 mt-4 text-slate-600">
                <p>1个月: 60篇 → 推荐率30%</p>
                <p>6个月: 360篇 → 推荐率60%</p>
                <p className="text-indigo-600 font-bold">12个月: 720篇 → 推荐率80%+</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <Database className="w-8 h-8 text-emerald-500 mb-4" />
              <h4 className="font-bold text-slate-900 mb-2">第三重：数据资产壁垒</h4>
              <div className="text-sm space-y-2 mt-4 text-slate-600">
                <p>CDP积累的客户数据是核心资产</p>
                <p className="text-emerald-600 font-medium">竞品无法复制你的数据积累</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
