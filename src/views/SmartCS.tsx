import { MessageSquare, Phone, Calendar, User, Send, Bot, Search } from 'lucide-react';

export function SmartCS() {
  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-8rem)] md:h-[calc(100vh-8rem)] flex flex-col bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="py-4 md:h-16 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between px-4 md:px-6 bg-slate-50 shrink-0 gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Bot className="w-5 h-5 text-purple-600" />
            智能客服转化 Agent 4
          </h2>
          <p className="text-xs text-slate-500">24/7 全天候自动接待，毫秒级响应</p>
        </div>
        <div className="flex items-center gap-3 self-start md:self-auto">
          <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            AI 接管中
          </span>
          <div className="text-sm font-medium text-slate-600 border-l border-slate-300 pl-3">
            今日已转化: <span className="text-purple-600 font-bold">8 单</span>
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden flex-col md:flex-row">
        {/* Left Sidebar - Chat List */}
        <div className="hidden md:block w-80 border-r border-slate-200 bg-slate-50 overflow-y-auto">
          <div className="p-4">
            <div className="relative">
              <SearchIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="搜索访客..." 
                className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
              />
            </div>
          </div>
          
          <div className="space-y-1">
            <ChatListItem active={true} name="李女士 (小红书)" time="刚刚" msg="好的，那帮我约明天上午10点吧" tag="高意向" />
            <ChatListItem active={false} name="匿名用户 (抖音)" time="10分钟前" msg="种植牙大概多少钱？" tag="咨询中" />
            <ChatListItem active={false} name="王先生 (微信)" time="凌晨 02:15" msg="谢谢，明天一早我过去" tag="已预约" />
            <ChatListItem active={false} name="张宝妈 (小红书)" time="昨天" msg="儿童涂氟多少钱？" tag="已流失" />
          </div>
        </div>

        {/* Right - Chat Area */}
        <div className="flex-1 flex flex-col bg-white w-full">
          {/* Chat Info Bar */}
          <div className="h-14 border-b border-slate-100 flex items-center justify-between px-4 md:px-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center font-bold">李</div>
              <div>
                <div className="text-sm font-bold text-slate-800">李女士 <span className="text-xs font-normal text-slate-500 ml-1">来自 小红书</span></div>
                <div className="text-xs text-slate-500">意向：隐形矫正</div>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="p-2 text-slate-400 hover:text-slate-600 bg-slate-50 rounded-lg"><Phone className="w-4 h-4" /></button>
              <button className="p-2 text-slate-400 hover:text-slate-600 bg-slate-50 rounded-lg"><User className="w-4 h-4" /></button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
            <div className="text-center text-xs text-slate-400 my-4">今天 09:12</div>
            
            <Message type="user" text="你好，我在小红书看到你们的隐形矫正案例，想问下大概要多久？我今年26岁还能做吗？" />
            
            <Message type="ai" text="您好！我是瑞齿口腔的AI助理🤖。26岁做隐形矫正完全没问题的！实际上我们有很多25-35岁的成年人矫正案例。隐形矫正的时间一般在1-2年左右，具体取决于您牙齿的拥挤程度和咬合情况。您是觉得牙齿哪里不太整齐呢？" />
            
            <Message type="user" text="主要是门牙有点外凸，拍照不好看。你们在朝阳大悦城附近是吧？" />
            
            <Message type="ai" text="是的！我们就在朝阳大悦城旁边（青年路地铁站B口出步行200米）。门牙外凸是隐形矫正非常擅长解决的问题，我们可以通过数字化口扫，提前在电脑上看到矫正后的效果哦！✨ 

为了给您更准确的评估，建议您来院做个免费的【3D数字化口扫检查】。明天上午或者周末您方便过来看看吗？" />
            
            <Message type="user" text="好的，那帮我约明天上午10点吧。手机号是 138xxxx1234" />
            
            {/* Action Card */}
            <div className="flex justify-center my-4">
              <div className="bg-white border border-purple-200 rounded-xl p-4 shadow-sm max-w-sm w-full">
                <div className="flex items-center gap-2 text-purple-700 font-bold mb-3">
                  <Calendar className="w-4 h-4" /> AI 已自动生成预约单
                </div>
                <div className="space-y-2 text-sm text-slate-600">
                  <div className="flex justify-between"><span>患者：</span><span className="font-medium text-slate-900">李女士</span></div>
                  <div className="flex justify-between"><span>电话：</span><span className="font-medium text-slate-900">138****1234</span></div>
                  <div className="flex justify-between"><span>项目：</span><span className="font-medium text-slate-900">隐形矫正初诊+口扫</span></div>
                  <div className="flex justify-between"><span>时间：</span><span className="font-medium text-slate-900">明天 10:00 AM</span></div>
                </div>
                <button className="w-full mt-4 bg-purple-50 text-purple-700 py-2 rounded-lg text-sm font-bold border border-purple-100">
                  已同步至诊所日历
                </button>
              </div>
            </div>

            <Message type="ai" text="太好了！已经为您预约成功✅。明天上午10:00，请凭手机号到前台登记。稍后我会把详细的地址导航和就诊须知发给您。期待您的到来！" />
          </div>

          {/* Input Area (Disabled to show AI is handling it) */}
          <div className="p-4 bg-white border-t border-slate-200">
            <div className="relative">
              <input 
                type="text" 
                disabled
                placeholder="AI 正在全自动接管对话中，无需人工干预..." 
                className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-500 cursor-not-allowed"
              />
              <button disabled className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-slate-300">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChatListItem({ active, name, time, msg, tag }: any) {
  return (
    <div className={`p-4 border-b border-slate-100 cursor-pointer transition-colors ${active ? 'bg-white border-l-4 border-l-purple-500' : 'hover:bg-white border-l-4 border-l-transparent'}`}>
      <div className="flex justify-between items-start mb-1">
        <div className="font-bold text-sm text-slate-800">{name}</div>
        <div className="text-xs text-slate-400">{time}</div>
      </div>
      <div className="text-xs text-slate-500 truncate mb-2">{msg}</div>
      <span className={`text-[10px] px-2 py-0.5 rounded font-medium ${
        tag === '高意向' ? 'bg-red-50 text-red-600' :
        tag === '已预约' ? 'bg-emerald-50 text-emerald-600' :
        'bg-slate-100 text-slate-600'
      }`}>
        {tag}
      </span>
    </div>
  );
}

function Message({ type, text }: any) {
  const isAI = type === 'ai';
  return (
    <div className={`flex gap-2 md:gap-3 max-w-[90%] md:max-w-[80%] ${isAI ? '' : 'ml-auto flex-row-reverse'}`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isAI ? 'bg-purple-100 text-purple-600' : 'bg-slate-200 text-slate-600'}`}>
        {isAI ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
      </div>
      <div className={`p-3 md:p-4 rounded-2xl text-sm whitespace-pre-wrap leading-relaxed ${
        isAI 
          ? 'bg-white border border-slate-200 text-slate-700 rounded-tl-none shadow-sm' 
          : 'bg-purple-600 text-white rounded-tr-none shadow-sm'
      }`}>
        {text}
      </div>
    </div>
  );
}

function SearchIcon(props: any) {
  return <Search {...props} />;
}
