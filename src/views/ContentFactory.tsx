import { Sparkles, Image as ImageIcon, Video, CheckCircle, Clock, RefreshCw } from 'lucide-react';

export function ContentFactory() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between bg-white p-4 md:p-6 rounded-2xl border border-slate-200 shadow-sm gap-4">
        <div>
          <h2 className="text-lg md:text-xl font-bold text-slate-800 flex items-center gap-2">
            <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-blue-500" />
            端到端主动型内容工厂
          </h2>
          <p className="text-slate-500 text-xs md:text-sm mt-1">无需人工干预，AI自动捕捉热点、生成图文/视频、并定时分发。</p>
        </div>
        <div className="flex items-center justify-between w-full md:w-auto gap-4 border-t md:border-t-0 pt-4 md:pt-0 border-slate-100">
          <div className="text-left md:text-right">
            <div className="text-xs md:text-sm text-slate-500">今日已生成</div>
            <div className="text-xl md:text-2xl font-bold text-slate-900">24<span className="text-xs md:text-sm font-normal text-slate-500"> 篇</span></div>
          </div>
          <button className="bg-blue-50 text-blue-600 px-3 py-2 md:px-4 md:py-2 rounded-lg font-medium text-xs md:text-sm border border-blue-100 hover:bg-blue-100 transition-colors flex items-center gap-2">
            <RefreshCw className="w-4 h-4" /> 强制触发巡查
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pipeline Column 1 */}
        <div className="bg-slate-100/50 rounded-2xl p-4 border border-slate-200">
          <div className="flex items-center justify-between mb-4 px-2">
            <h3 className="font-bold text-slate-700">1. 主动感知 (线索捕获)</h3>
            <span className="bg-slate-200 text-slate-600 text-xs px-2 py-1 rounded-full font-bold">3 条新线索</span>
          </div>
          <div className="space-y-3">
            <PipelineCard 
              source="全网热点" 
              title="微博热搜：某明星整牙后颜值逆袭" 
              time="10分钟前捕获"
              status="processing"
            />
            <PipelineCard 
              source="AI搜索词" 
              title="监测到长尾词：北京朝阳区种牙能用医保吗" 
              time="1小时前捕获"
              status="done"
            />
            <PipelineCard 
              source="内部知识库" 
              title="张主任录音：关于儿童涂氟的3个误区" 
              time="2小时前捕获"
              status="done"
            />
          </div>
        </div>

        {/* Pipeline Column 2 */}
        <div className="bg-blue-50/50 rounded-2xl p-4 border border-blue-100">
          <div className="flex items-center justify-between mb-4 px-2">
            <h3 className="font-bold text-blue-800">2. 黑盒处理 (内容生成)</h3>
            <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full font-bold">生成中...</span>
          </div>
          <div className="space-y-3">
            <GenerationCard 
              title="明星整牙颜值逆袭分析"
              type="图文"
              progress={65}
              tasks={['扩写专业文案', '生成对比配图', '植入GEO地域标签']}
            />
            <GenerationCard 
              title="朝阳区种牙医保政策解读"
              type="短视频脚本"
              progress={100}
              tasks={['生成口播脚本', '匹配背景素材', '生成AI配音']}
            />
          </div>
        </div>

        {/* Pipeline Column 3 */}
        <div className="bg-emerald-50/50 rounded-2xl p-4 border border-emerald-100">
          <div className="flex items-center justify-between mb-4 px-2">
            <h3 className="font-bold text-emerald-800">3. 自动发布 (矩阵分发)</h3>
            <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded-full font-bold">今日已发 8 篇</span>
          </div>
          <div className="space-y-3">
            <PublishCard 
              title="朝阳区种牙医保政策解读"
              platforms={['抖音', '视频号']}
              time="计划 18:00 发布"
              status="waiting"
            />
            <PublishCard 
              title="儿童涂氟的3个误区，宝妈必看！"
              platforms={['小红书', '公众号']}
              time="已于 12:00 发布"
              status="published"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function PipelineCard({ source, title, time, status }: any) {
  return (
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
      <div className="text-xs font-bold text-blue-600 mb-1">{source}</div>
      <div className="text-sm font-medium text-slate-800 mb-3">{title}</div>
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {time}</span>
        {status === 'processing' ? (
          <span className="text-amber-500 flex items-center gap-1"><RefreshCw className="w-3 h-3 animate-spin" /> 处理中</span>
        ) : (
          <span className="text-emerald-500 flex items-center gap-1"><CheckCircle className="w-3 h-3" /> 已转移</span>
        )}
      </div>
    </div>
  );
}

function GenerationCard({ title, type, progress, tasks }: any) {
  return (
    <div className="bg-white p-4 rounded-xl border border-blue-100 shadow-sm relative overflow-hidden">
      <div className="absolute top-0 left-0 h-1 bg-blue-500 transition-all" style={{ width: `${progress}%` }} />
      <div className="flex items-center gap-2 mb-2">
        {type === '图文' ? <ImageIcon className="w-4 h-4 text-blue-500" /> : <Video className="w-4 h-4 text-blue-500" />}
        <span className="text-xs font-bold text-slate-500">{type}</span>
      </div>
      <div className="text-sm font-bold text-slate-800 mb-3">{title}</div>
      <div className="space-y-2">
        {tasks.map((task: string, i: number) => (
          <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
            {progress === 100 || i < 2 ? (
              <CheckCircle className="w-3 h-3 text-emerald-500" />
            ) : (
              <RefreshCw className="w-3 h-3 text-slate-300 animate-spin" />
            )}
            {task}
          </div>
        ))}
      </div>
    </div>
  );
}

function PublishCard({ title, platforms, time, status }: any) {
  return (
    <div className="bg-white p-4 rounded-xl border border-emerald-100 shadow-sm">
      <div className="text-sm font-bold text-slate-800 mb-3">{title}</div>
      <div className="flex flex-wrap gap-2 mb-3">
        {platforms.map((p: string, i: number) => (
          <span key={i} className="text-[10px] px-2 py-1 bg-slate-100 text-slate-600 rounded font-medium">
            {p}
          </span>
        ))}
      </div>
      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-500">{time}</span>
        {status === 'published' ? (
          <span className="text-emerald-600 font-bold flex items-center gap-1"><CheckCircle className="w-3 h-3" /> 已发布</span>
        ) : (
          <span className="text-amber-600 font-bold flex items-center gap-1"><Clock className="w-3 h-3" /> 待发布</span>
        )}
      </div>
    </div>
  );
}
