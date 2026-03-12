import { useState } from 'react';
import { 
  LayoutDashboard, 
  PenTool, 
  Search, 
  MessageSquare, 
  Users, 
  Settings,
  Bot,
  Bell,
  Activity,
  Menu,
  X
} from 'lucide-react';
import { Overview } from './views/Overview';
import { ContentFactory } from './views/ContentFactory';
import { SmartCS } from './views/SmartCS';
import { AIMonitor } from './views/AIMonitor';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setIsMobileMenuOpen(false);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'overview': return <Overview />;
      case 'content': return <ContentFactory />;
      case 'cs': return <SmartCS />;
      case 'monitor': return <AIMonitor />;
      default: return <Overview />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden relative">
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-slate-300 flex flex-col transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800 bg-slate-950">
          <div className="flex items-center">
            <Bot className="w-6 h-6 text-blue-500 mr-2" />
            <span className="text-white font-bold text-lg tracking-wide">OpenClaw OS</span>
          </div>
          <button className="md:hidden text-slate-400 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-4">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-2">
            核心引擎
          </div>
          <nav className="space-y-1">
            <NavItem 
              icon={<LayoutDashboard className="w-5 h-5" />} 
              label="经营总览" 
              active={activeTab === 'overview'} 
              onClick={() => handleTabChange('overview')} 
            />
            <NavItem 
              icon={<PenTool className="w-5 h-5" />} 
              label="内容工厂 (Agent 1)" 
              active={activeTab === 'content'} 
              onClick={() => handleTabChange('content')} 
              badge="运行中"
            />
            <NavItem 
              icon={<Search className="w-5 h-5" />} 
              label="AI搜索监控 (Agent 2)" 
              active={activeTab === 'monitor'} 
              onClick={() => handleTabChange('monitor')} 
            />
            <NavItem 
              icon={<MessageSquare className="w-5 h-5" />} 
              label="智能客服 (Agent 4)" 
              active={activeTab === 'cs'} 
              onClick={() => handleTabChange('cs')} 
              badge="3条新线索"
            />
            <NavItem 
              icon={<Users className="w-5 h-5" />} 
              label="CDP客户中枢" 
              active={activeTab === 'cdp'} 
              onClick={() => handleTabChange('cdp')} 
            />
          </nav>
        </div>

        <div className="mt-auto p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
              瑞
            </div>
            <div>
              <div className="text-sm font-medium text-white">瑞齿口腔 (朝阳店)</div>
              <div className="text-xs text-emerald-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                全自动托管中
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden w-full">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 shrink-0">
          <div className="flex items-center gap-3">
            <button 
              className="md:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-lg"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg md:text-xl font-bold text-slate-800 truncate">
              {activeTab === 'overview' && '经营总览'}
              {activeTab === 'content' && '端到端主动型内容工厂'}
              {activeTab === 'cs' && '24/7 智能客服与转化'}
              {activeTab === 'monitor' && 'AI大模型搜索监控 (GEO)'}
              {activeTab === 'cdp' && 'CDP客户数据中枢'}
            </h1>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-auto p-4 md:p-8 bg-slate-50/50">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, onClick, badge }: any) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all ${
        active 
          ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
      }`}
    >
      <div className="flex items-center gap-3">
        {icon}
        <span className="text-sm font-medium">{label}</span>
      </div>
      {badge && (
        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
          active ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-300 border border-slate-700'
        }`}>
          {badge}
        </span>
      )}
    </button>
  );
}
