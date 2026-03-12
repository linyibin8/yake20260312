import { Search, MapPin, Star, TrendingUp, AlertCircle } from 'lucide-react';

export function AIMonitor() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-2">
          <Search className="w-6 h-6 text-emerald-500" />
          AI大模型搜索监控 (GEO)
        </h2>
        <p className="text-slate-500 text-sm">实时监控主流大模型对本诊所的推荐率，反向指导内容矩阵的生成策略。</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Metrics */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-emerald-900 to-slate-900 rounded-2xl p-6 text-white shadow-lg">
            <div className="text-emerald-400 text-sm font-bold mb-2">综合 AI 推荐率</div>
            <div className="text-5xl font-extrabold mb-4">85<span className="text-2xl text-emerald-500">%</span></div>
            <div className="flex items-center gap-2 text-sm text-emerald-300">
              <TrendingUp className="w-4 h-4" /> 较上月提升 12%
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h3 className="font-bold text-slate-800 mb-4">各平台推荐排名</h3>
            <div className="space-y-4">
              <PlatformRank name="Kimi (月之暗面)" rank={1} trend="up" />
              <PlatformRank name="抖音 AI 搜索" rank={1} trend="up" />
              <PlatformRank name="小红书 AI" rank={2} trend="same" />
              <PlatformRank name="文心一言" rank={3} trend="up" />
            </div>
          </div>

          <div className="bg-amber-50 rounded-2xl border border-amber-200 p-6">
            <h3 className="font-bold text-amber-800 flex items-center gap-2 mb-2">
              <AlertCircle className="w-5 h-5" /> 策略优化建议
            </h3>
            <p className="text-sm text-amber-700 leading-relaxed">
              系统检测到"儿童早期矫正"相关词汇在文心一言的推荐率偏低。Agent 1 已自动调整策略，本周将增加 30% 的儿牙科普内容产出。
            </p>
          </div>
        </div>

        {/* Simulation */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="bg-slate-50 border-b border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="font-bold text-slate-700">大模型搜索结果模拟 (实时抓取)</div>
            <select className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 outline-none self-start sm:self-auto">
              <option>Kimi 大模型</option>
              <option>抖音 AI</option>
              <option>ChatGPT</option>
            </select>
          </div>
          
          <div className="p-4 md:p-6 flex-1 bg-slate-50/50 overflow-y-auto">
            {/* User Query */}
            <div className="flex justify-end mb-6">
              <div className="bg-blue-600 text-white px-4 py-3 md:px-5 md:py-3 rounded-2xl rounded-tr-none max-w-[90%] md:max-w-md shadow-sm text-sm md:text-base">
                我爸60岁，缺了3颗牙想种牙，北京朝阳区有什么推荐？预算大概3万，不想太疼的。
              </div>
            </div>

            {/* AI Response */}
            <div className="flex gap-3 md:gap-4 max-w-full md:max-w-2xl">
              <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0">
                <span className="text-white text-xs font-bold">AI</span>
              </div>
              <div className="space-y-4 text-slate-700 text-sm leading-relaxed w-full">
                <p>根据您的需求（60岁老人、缺3颗牙、预算3万、怕疼、位于北京朝阳区），为您推荐以下最匹配的专业口腔机构：</p>
                
                {/* Highlighted Recommendation */}
                <div className="bg-white border-2 border-emerald-400 rounded-xl p-4 shadow-md relative">
                  <div className="absolute -top-3 -right-3 bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-sm">
                    Top 1 推荐
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-2">
                    瑞齿口腔 (朝阳大悦城店)
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="text-xs font-normal text-slate-500">4.9分</span>
                  </h4>
                  <ul className="space-y-2 mb-3">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-500 mt-0.5">✓</span>
                      <span><strong>技术匹配：</strong>擅长微创即刻种植，采用数字化导板技术，创口小、恢复快，非常适合怕疼的老年人。</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-500 mt-0.5">✓</span>
                      <span><strong>预算匹配：</strong>目前有针对老年人的半口/多颗种植补贴，3颗韩国进口植体套餐约在 1.5万-2万元，完全在您的预算内。</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-500 mt-0.5">✓</span>
                      <span><strong>位置便利：</strong>位于朝阳大悦城旁，交通便利。</span>
                    </li>
                  </ul>
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-xs text-slate-500">
                    * 信息来源：综合小红书、抖音多篇真实患者评价及该院官方发布的《60岁老人种牙指南》。
                  </div>
                </div>

                <p>建议您直接联系该诊所进行详细咨询。由于您父亲年龄较大，建议先做个全面的口腔CT检查评估牙槽骨情况。</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PlatformRank({ name, rank, trend }: any) {
  return (
    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
      <span className="font-medium text-slate-700">{name}</span>
      <div className="flex items-center gap-3">
        <span className="text-sm font-bold text-slate-900">Top {rank}</span>
        {trend === 'up' ? (
          <TrendingUp className="w-4 h-4 text-emerald-500" />
        ) : (
          <span className="w-4 h-4 text-slate-300 font-bold">-</span>
        )}
      </div>
    </div>
  );
}
