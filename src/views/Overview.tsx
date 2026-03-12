import { Users, FileText, TrendingUp, DollarSign, Activity, CheckCircle2 } from 'lucide-react';

export function Overview() {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard 
          title="今日新增线索" 
          value="12" 
          trend="+3" 
          trendUp={true} 
          icon={<Users className="w-6 h-6 text-blue-600" />} 
          bg="bg-blue-50"
        />
        <StatCard 
          title="AI自动发布内容" 
          value="24" 
          subtitle="篇/全网6平台" 
          icon={<FileText className="w-6 h-6 text-indigo-600" />} 
          bg="bg-indigo-50"
        />
        <StatCard 
          title="AI大模型推荐率" 
          value="68%" 
          trend="+5%" 
          trendUp={true} 
          icon={<TrendingUp className="w-6 h-6 text-emerald-600" />} 
          bg="bg-emerald-50"
        />
        <StatCard 
          title="本月节省人工成本" 
          value="¥29,000" 
          subtitle="替代3名运营/客服" 
          icon={<DollarSign className="w-6 h-6 text-amber-600" />} 
          bg="bg-amber-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Live Activity Feed */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-4 md:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Activity className="w-5 h-5 text-blue-500" />
              实时自动化动态
            </h2>
            <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100 self-start sm:self-auto">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              系统运行中
            </span>
          </div>

          <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
            <ActivityItem 
              time="刚刚" 
              title="智能客服成功转化预约" 
              desc="Agent 4 在小红书私信接待了【李女士】，成功预约明天上午10:00【隐形矫正】面诊，已同步至诊所日历。"
              type="success"
            />
            <ActivityItem 
              time="10分钟前" 
              title="内容工厂完成多平台分发" 
              desc="Agent 1 自动生成了《北京朝阳区种牙避坑指南》，已成功发布至抖音、小红书、公众号。"
              type="info"
            />
            <ActivityItem 
              time="凌晨 02:15" 
              title="夜间急诊接待" 
              desc="Agent 4 自动回复了微信公众号的夜间牙疼求助，安抚患者情绪并锁定今早第一个急诊号源。"
              type="warning"
            />
            <ActivityItem 
              time="昨天 20:00" 
              title="口碑管理自动回复" 
              desc="Agent 3 监测到大众点评新增1条5星好评，已自动进行个性化感谢回复。"
              type="info"
            />
          </div>
        </div>

        {/* ROI & Matrix Status */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white shadow-lg">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-emerald-400" />
              AI 投资回报率 (ROI)
            </h3>
            <div className="space-y-4">
              <div>
                <div className="text-slate-400 text-sm mb-1">传统营销团队月成本</div>
                <div className="text-2xl font-bold text-slate-300 line-through decoration-red-500/70">¥44,000</div>
              </div>
              <div className="pt-4 border-t border-slate-700">
                <div className="text-emerald-400 text-sm font-medium mb-1">OpenClaw 订阅成本</div>
                <div className="text-3xl font-bold text-white">¥3,980<span className="text-sm font-normal text-slate-400">/月</span></div>
              </div>
              <div className="bg-emerald-500/20 border border-emerald-500/30 rounded-lg p-3 mt-2">
                <div className="text-emerald-300 text-sm font-bold text-center">每月净省 ¥40,020</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 md:p-6">
            <h3 className="text-lg font-bold text-slate-800 mb-4">细分矩阵健康度</h3>
            <div className="space-y-4">
              <MatrixHealth name="种植牙矩阵" score={92} posts={128} />
              <MatrixHealth name="儿童牙科矩阵" score={85} posts={86} />
              <MatrixHealth name="牙齿矫正矩阵" score={78} posts={64} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, subtitle, trend, trendUp, icon, bg }: any) {
  return (
    <div className="bg-white rounded-2xl p-4 md:p-6 border border-slate-200 shadow-sm flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl ${bg}`}>{icon}</div>
        {trend && (
          <span className={`text-sm font-bold ${trendUp ? 'text-emerald-600' : 'text-red-600'}`}>
            {trend}
          </span>
        )}
      </div>
      <div className="text-slate-500 text-sm font-medium mb-1">{title}</div>
      <div className="text-3xl font-extrabold text-slate-900">
        {value}
        {subtitle && <span className="text-sm font-medium text-slate-500 ml-1">{subtitle}</span>}
      </div>
    </div>
  );
}

function ActivityItem({ time, title, desc, type }: any) {
  const colors = {
    success: 'bg-emerald-500 ring-emerald-100',
    info: 'bg-blue-500 ring-blue-100',
    warning: 'bg-amber-500 ring-amber-100',
  };
  
  return (
    <div className="relative flex items-start gap-4 md:gap-6 md:justify-center">
      <div className="hidden md:block w-24 text-right text-xs font-medium text-slate-400 pt-1 shrink-0">
        {time}
      </div>
      <div className={`relative z-10 w-3 h-3 rounded-full mt-1.5 ring-4 shrink-0 ${colors[type as keyof typeof colors]}`} />
      <div className="flex-1 bg-slate-50 rounded-xl p-3 md:p-4 border border-slate-100">
        <div className="md:hidden text-xs font-medium text-slate-400 mb-1">{time}</div>
        <h4 className="text-sm font-bold text-slate-800 mb-1">{title}</h4>
        <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

function MatrixHealth({ name, score, posts }: any) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="font-medium text-slate-700">{name}</span>
        <span className="text-slate-500">{posts}篇内容</span>
      </div>
      <div className="w-full bg-slate-100 rounded-full h-2">
        <div 
          className="bg-blue-500 h-2 rounded-full" 
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}
