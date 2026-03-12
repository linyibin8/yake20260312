import { XCircle, TrendingDown, Search, Users, Bot } from 'lucide-react';

export function PainPoints() {
  return (
    <section id="insight" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">商业洞察：传统营销的失效与AI时代的破局点</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">用户行为正在发生根本性改变，传统的获客方式已经无法适应AI时代的节奏。</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* 传统痛点 */}
          <div className="bg-red-50/50 rounded-3xl p-8 border border-red-100">
            <div className="flex items-center gap-3 mb-6 text-red-600">
              <TrendingDown className="w-8 h-8" />
              <h3 className="text-2xl font-bold">传统广告的死穴</h3>
            </div>
            
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <Search className="w-5 h-5 text-slate-500" /> 传统SEO与广告
                </h4>
                <ul className="space-y-2">
                  {['单向传播，用户看完无法立刻互动', '缺乏即时转化闭环，流量白白流失', '买排名越来越贵，竞争白热化', 'AI搜索崛起，传统SEO效果断崖式下跌'].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-700">
                      <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <Users className="w-5 h-5 text-slate-500" /> 传统营销团队
                </h4>
                <ul className="space-y-2">
                  {['文案、美工、排版、运营...人力成本高', '内容产出慢，追不上热点', '人工客服无法24小时在线，错失夜间咨询'].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-700">
                      <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* AI时代破局 */}
          <div className="bg-emerald-50/50 rounded-3xl p-8 border border-emerald-100">
            <div className="flex items-center gap-3 mb-6 text-emerald-600">
              <Bot className="w-8 h-8" />
              <h3 className="text-2xl font-bold">三位一体破局策略</h3>
            </div>

            <div className="relative pl-8 pb-8 border-l-2 border-emerald-200 last:pb-0">
              <div className="absolute w-4 h-4 bg-emerald-500 rounded-full -left-[9px] top-1" />
              <h4 className="text-lg font-bold text-slate-900 mb-2">1️⃣ 细分矩阵</h4>
              <p className="text-slate-600">构建"细分专家型"自媒体多矩阵，精准匹配用户长尾需求。</p>
            </div>
            
            <div className="relative pl-8 pb-8 border-l-2 border-emerald-200 last:pb-0">
              <div className="absolute w-4 h-4 bg-emerald-500 rounded-full -left-[9px] top-1" />
              <h4 className="text-lg font-bold text-slate-900 mb-2">2️⃣ AI推荐（GEO）</h4>
              <p className="text-slate-600">构建被AI"偏爱"的专业内容网，让AI主动推荐你。</p>
            </div>

            <div className="relative pl-8 border-l-2 border-transparent">
              <div className="absolute w-4 h-4 bg-emerald-500 rounded-full -left-[9px] top-1" />
              <h4 className="text-lg font-bold text-slate-900 mb-2">3️⃣ 即时转化（24/7客服）</h4>
              <p className="text-slate-600">毫秒级自动接待，第一时间响应，将咨询转化为预约。</p>
            </div>

            <div className="mt-8 p-4 bg-emerald-100/50 rounded-xl text-emerald-800 font-medium text-center border border-emerald-200">
              底层支撑：OpenClaw智能体OS + CDP数据中枢
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
