import { motion } from 'motion/react';
import { Stethoscope, Baby, Smile, Activity } from 'lucide-react';

const matrices = [
  {
    icon: <Stethoscope className="w-6 h-6" />,
    title: "种植牙矩阵",
    target: "45-65岁缺牙人群",
    platforms: "小红书 + 抖音 + 公众号",
    triggers: ["老人种牙哪家好", "种植牙多少钱", "all-on-4种植牙", "种植牙医保报销"],
    color: "bg-blue-50 text-blue-700 border-blue-200"
  },
  {
    icon: <Smile className="w-6 h-6" />,
    title: "牙齿矫正矩阵",
    target: "18-35岁年轻人",
    platforms: "小红书 + 抖音 + B站",
    triggers: ["隐形牙套推荐", "牙齿矫正最佳年龄", "矫正牙齿多少钱"],
    color: "bg-purple-50 text-purple-700 border-purple-200"
  },
  {
    icon: <Baby className="w-6 h-6" />,
    title: "儿童牙科矩阵",
    target: "25-40岁宝妈",
    platforms: "小红书 + 抖音 + 视频号",
    triggers: ["孩子蛀牙怎么办", "儿童涂氟有必要吗", "窝沟封闭什么时候做"],
    color: "bg-pink-50 text-pink-700 border-pink-200"
  },
  {
    icon: <Activity className="w-6 h-6" />,
    title: "其他细分矩阵",
    target: "全年龄段细分需求",
    platforms: "全平台覆盖",
    triggers: ["牙周治疗", "美白修复", "补牙根管"],
    color: "bg-amber-50 text-amber-700 border-amber-200"
  }
];

export function Matrix() {
  return (
    <section id="matrix" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">流量截流：构建"细分专家型"自媒体多矩阵</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">大而全的"综合牙科"内容已无法匹配AI时代用户细颗粒度的提问要求。必须通过细分矩阵，让AI精准匹配并推荐你。</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {matrices.map((item, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className={`p-6 rounded-2xl border ${item.color.split(' ')[0]} ${item.color.split(' ')[2]} bg-white shadow-sm`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${item.color.split(' ')[0]} ${item.color.split(' ')[1]}`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
              <div className="space-y-3 text-sm text-slate-600 mb-6">
                <p><strong className="text-slate-900">目标人群：</strong>{item.target}</p>
                <p><strong className="text-slate-900">平台：</strong>{item.platforms}</p>
              </div>
              <div>
                <strong className="text-xs text-slate-500 uppercase tracking-wider block mb-2">AI触发场景</strong>
                <ul className="space-y-1">
                  {item.triggers.map((trigger, i) => (
                    <li key={i} className="text-sm flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-current opacity-50" />
                      {trigger}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">GEO优化内容策略（以种植牙为例）</h3>
          <div className="grid md:grid-cols-5 gap-4">
            {[
              { title: "价格类 (20%)", items: ["北京种植牙价格表2024", "韩国vs瑞士植体对比", "医保能报销吗？"] },
              { title: "技术类 (25%)", items: ["all-on-4是什么？", "即拔即种vs传统", "能用多久？"] },
              { title: "案例类 (25%)", items: ["60岁阿姨种牙记录", "半口种植牙分享", "失败案例警示"] },
              { title: "避坑类 (20%)", items: ["低价陷阱揭秘", "不适合种牙的情况", "必问医生的5个问题"] },
              { title: "地域类 (10%)", items: ["朝阳区去哪家？", "北京医院怎么选？"] }
            ].map((col, idx) => (
              <div key={idx} className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                <h4 className="font-bold text-slate-800 mb-3 text-sm">{col.title}</h4>
                <ul className="space-y-2">
                  {col.items.map((item, i) => (
                    <li key={i} className="text-xs text-slate-600 leading-relaxed">• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            {['Q&A问答格式', '包含具体数据', '嵌入地域标签', '使用专业术语', '自然植入诊所'].map((tag, i) => (
              <span key={i} className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-medium border border-emerald-200">
                ✅ {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
