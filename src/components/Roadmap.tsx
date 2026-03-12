export function Roadmap() {
  const phases = [
    {
      title: "第一阶段：基础搭建",
      time: "1-2周",
      tasks: ["OpenClaw平台部署", "诊所知识库建立", "智能客服上线", "2-3个细分账号创建"]
    },
    {
      title: "第二阶段：内容矩阵建设",
      time: "3-4周",
      tasks: ["内容工厂Agent上线", "每账号10-15篇内容", "AI搜索监控上线", "口碑管理上线"]
    },
    {
      title: "第三阶段：优化与扩张",
      time: "1-2月",
      tasks: ["根据AI监控优化策略", "扩展更多细分账号", "LBS截流上线", "CDP数据中台搭建"]
    },
    {
      title: "第四阶段：规模化运营",
      time: "持续进行",
      tasks: ["全自动化运行", "AI推荐率持续提升", "复制到其他门店/城市"]
    }
  ];

  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">实施路线图</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">清晰的落地路径，确保方案快速见效。</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-800 md:-translate-x-1/2" />

          <div className="space-y-12">
            {phases.map((phase, idx) => (
              <div key={idx} className={`relative flex flex-col md:flex-row gap-8 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 w-8 h-8 bg-blue-500 rounded-full border-4 border-slate-900 md:-translate-x-1/2 flex items-center justify-center z-10">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>

                {/* Content */}
                <div className="ml-12 md:ml-0 md:w-1/2 flex flex-col justify-center">
                  <div className={`bg-slate-800 rounded-2xl p-6 border border-slate-700 ${idx % 2 === 0 ? 'md:mr-12' : 'md:ml-12'}`}>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-bold text-white">{phase.title}</h3>
                      <span className="px-3 py-1 bg-slate-700 text-slate-300 text-xs rounded-full font-medium">{phase.time}</span>
                    </div>
                    <ul className="space-y-2">
                      {phase.tasks.map((task, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-slate-400">
                          <span className="text-emerald-400">✅</span> {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
