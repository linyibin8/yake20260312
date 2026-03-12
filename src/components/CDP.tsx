import { Share2, UserCircle, Target } from 'lucide-react';

export function CDP() {
  return (
    <section id="cdp" className="py-20 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">数据底座：CDP数据中枢</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">打通全域数据，构建统一客户画像，实现精准营销与转化追踪。</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Data Sources */}
          <div className="flex flex-wrap justify-center md:justify-between gap-4 mb-12 relative z-10">
            {['抖音私信', '小红书评论', '微信公众号', '大众点评', '线下门店'].map((source, i) => (
              <div key={i} className="bg-slate-800 border border-slate-700 rounded-xl p-4 w-32 text-center shadow-xl">
                <Share2 className="w-6 h-6 mx-auto mb-2 text-blue-400" />
                <span className="text-sm font-medium">{source}</span>
              </div>
            ))}
          </div>

          {/* Connecting Lines (Hidden on mobile for simplicity) */}
          <div className="hidden md:block absolute top-20 left-16 right-16 h-16 border-b-2 border-l-2 border-r-2 border-blue-500/30 rounded-b-3xl z-0" />
          <div className="hidden md:block absolute top-36 left-1/2 w-0.5 h-8 bg-blue-500/30 -translate-x-1/2 z-0" />

          {/* One-ID */}
          <div className="bg-gradient-to-r from-blue-900 to-indigo-900 border border-blue-500/50 rounded-2xl p-6 mb-12 relative z-10 text-center max-w-2xl mx-auto shadow-2xl shadow-blue-900/50">
            <UserCircle className="w-8 h-8 mx-auto mb-3 text-blue-400" />
            <h3 className="text-xl font-bold mb-2">One-ID 统一身份识别</h3>
            <p className="text-blue-200 text-sm">抖音ID + 小红书ID + 微信OpenID + 手机号 → 统一客户ID</p>
            <p className="text-slate-400 text-xs mt-2">打通：同一用户在不同平台的行为轨迹</p>
          </div>

          {/* Connection */}
          <div className="hidden md:block absolute top-[280px] left-1/2 w-0.5 h-8 bg-blue-500/30 -translate-x-1/2 z-0" />

          {/* Customer View */}
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8 relative z-10 max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-8">
              <Target className="w-6 h-6 text-emerald-400" />
              <h3 className="text-xl font-bold">客户全景视图</h3>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
                <h4 className="text-slate-300 font-medium mb-2 text-sm">基础信息</h4>
                <p className="text-slate-500 text-xs">年龄、性别、地域</p>
              </div>
              <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
                <h4 className="text-slate-300 font-medium mb-2 text-sm">行为轨迹</h4>
                <p className="text-slate-500 text-xs">看过什么内容、咨询过什么问题</p>
              </div>
              <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
                <h4 className="text-slate-300 font-medium mb-2 text-sm">意向判断</h4>
                <p className="text-slate-500 text-xs">对哪类服务感兴趣、意向程度</p>
              </div>
              <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
                <h4 className="text-slate-300 font-medium mb-2 text-sm">转化记录</h4>
                <p className="text-slate-500 text-xs">是否到店、是否成交、消费金额</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
