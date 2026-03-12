import { CheckCircle2 } from 'lucide-react';

const plans = [
  {
    name: "SaaS订阅制",
    target: "适合中小诊所",
    price: "3,980",
    unit: "元/月",
    features: [
      "OpenClaw平台使用权限",
      "4大Agent自动化系统",
      "3个细分账号运营 (每月30篇)",
      "AI搜索监控周报",
      "口碑管理 (2个平台)",
      "智能客服 (微信/QQ)"
    ],
    highlight: false
  },
  {
    name: "全案代运营",
    target: "适合中大型诊所",
    price: "9,800",
    unit: "元/月 + 提成",
    features: [
      "包含SaaS订阅全部服务",
      "6个细分账号矩阵运营",
      "每月60篇专业内容",
      "口碑管理 (5个平台)",
      "LBS地理围栏截流",
      "CDP数据中台",
      "效果提成：到店客户 50元/人"
    ],
    highlight: true
  },
  {
    name: "按效果付费",
    target: "适合低风险尝试",
    price: "2,980",
    unit: "元/月 + 按效果",
    features: [
      "基础平台使用权限",
      "有效咨询：20元/条",
      "到店客户：100元/人",
      "成交客户：成交额的3%"
    ],
    highlight: false
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">商业模式</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">灵活的合作模式，为您节省66%+营销成本，实现可量化的全链路数据追踪。</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, idx) => (
            <div 
              key={idx} 
              className={`relative rounded-3xl p-8 ${
                plan.highlight 
                  ? 'bg-slate-900 text-white shadow-2xl scale-105 z-10' 
                  : 'bg-white text-slate-900 border border-slate-200 shadow-sm'
              }`}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-bold tracking-wide">
                  推荐选择
                </div>
              )}
              <div className="text-center mb-8">
                <h3 className={`text-xl font-bold mb-2 ${plan.highlight ? 'text-white' : 'text-slate-900'}`}>{plan.name}</h3>
                <p className={`text-sm mb-6 ${plan.highlight ? 'text-slate-400' : 'text-slate-500'}`}>{plan.target}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-extrabold">{plan.price}</span>
                  <span className={`text-sm font-medium ${plan.highlight ? 'text-slate-400' : 'text-slate-500'}`}>{plan.unit}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 className={`w-5 h-5 shrink-0 ${plan.highlight ? 'text-blue-400' : 'text-emerald-500'}`} />
                    <span className={plan.highlight ? 'text-slate-300' : 'text-slate-600'}>{feat}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 rounded-xl font-bold transition-colors ${
                plan.highlight 
                  ? 'bg-blue-500 hover:bg-blue-600 text-white' 
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-900'
              }`}>
                选择此方案
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 max-w-4xl mx-auto bg-blue-50 rounded-2xl p-8 border border-blue-100 text-center">
          <h3 className="text-lg font-bold text-blue-900 mb-4">收入测算参考</h3>
          <div className="flex flex-wrap justify-center gap-8 text-blue-800">
            <div>单诊所月收入：<strong className="text-xl">8K-1.2W</strong></div>
            <div>10家诊所年收：<strong className="text-xl">100万</strong></div>
            <div>100家诊所年收：<strong className="text-xl">1000万</strong></div>
          </div>
        </div>
      </div>
    </section>
  );
}
