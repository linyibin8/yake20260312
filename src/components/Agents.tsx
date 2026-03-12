import { Search, MessageSquare, Headset, Zap } from 'lucide-react';

const agents = [
  {
    id: "Agent 1",
    name: "端到端主动型内容工厂",
    icon: <Zap className="w-6 h-6" />,
    color: "blue",
    desc: "从预设脚本转向目标驱动型智能自动执行",
    features: [
      "主动感知：全网热点、医生观点、内部新闻、AI搜索热点",
      "黑盒处理：内容扩写、配图生成、视频脚本、GEO优化",
      "自动发布：分析流量高峰，定时自动发布到6大矩阵"
    ],
    highlight: "真正实现：从一个idea到全网铺开的零人工干预！"
  },
  {
    id: "Agent 2",
    name: "AI搜索监控",
    icon: <Search className="w-6 h-6" />,
    color: "emerald",
    desc: "持续监控各大AI大模型是否推荐你，反向指导内容策略",
    features: [
      "监控平台：ChatGPT, Gemini, 文心一言, 抖音/小红书AI搜索",
      "输出追踪：AI推荐率追踪、被引用内容分析",
      "策略优化：竞品分析、内容优化建议"
    ]
  },
  {
    id: "Agent 3",
    name: "口碑管理",
    icon: <MessageSquare className="w-6 h-6" />,
    color: "amber",
    desc: "全网多平台评价实时监控与智能回复",
    features: [
      "监控平台：大众点评、美团、小红书、抖音、Google商家",
      "智能处理：新评价情感分析、负面告警",
      "自动互动：智能回复、好评邀请"
    ]
  },
  {
    id: "Agent 4",
    name: "智能客服转化 (杀手锏)",
    icon: <Headset className="w-6 h-6" />,
    color: "purple",
    desc: "24/7全天候自动接待，夜间急症也能秒回",
    features: [
      "全渠道接入：微信、QQ、网站、抖音私信、小红书私信",
      "毫秒级响应：不流失任何咨询",
      "业务闭环：专业解答，引导预约，自动同步CRM"
    ]
  }
];

const colorMap: Record<string, string> = {
  blue: "bg-blue-50 border-blue-200 text-blue-700",
  emerald: "bg-emerald-50 border-emerald-200 text-emerald-700",
  amber: "bg-amber-50 border-amber-200 text-amber-700",
  purple: "bg-purple-50 border-purple-200 text-purple-700",
};

export function Agents() {
  return (
    <section id="agents" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">核心引擎：四大OpenClaw AI Agent</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">由OpenClaw OS驱动的四大智能体，覆盖从内容生产到转化接待的全链路。</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {agents.map((agent, idx) => (
            <div key={idx} className="border border-slate-200 rounded-3xl p-8 hover:shadow-xl transition-shadow bg-white">
              <div className="flex items-start gap-4 mb-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${colorMap[agent.color]}`}>
                  {agent.icon}
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-500 mb-1">{agent.id}</div>
                  <h3 className="text-2xl font-bold text-slate-900">{agent.name}</h3>
                  <p className="text-slate-600 mt-2">{agent.desc}</p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {agent.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-slate-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {agent.highlight && (
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 text-sm font-medium text-slate-800 text-center">
                  ✨ {agent.highlight}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
