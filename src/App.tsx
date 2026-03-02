import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  ArrowLeft, 
  ArrowRight, 
  RotateCcw, 
  Shield, 
  Globe, 
  Zap, 
  Lock,
  ChevronRight,
  History,
  Star,
  Settings,
  X,
  Plus,
  Layout,
  Trash2,
  Moon,
  Sun,
  Monitor,
  Info,
  ExternalLink,
  Check
} from 'lucide-react';

// --- Types ---

interface Settings {
  searchEngine: string;
  blockPopups: boolean;
  doNotTrack: boolean;
  theme: 'light' | 'dark' | 'system';
  adBlock: boolean;
  userAgent: string;
}

interface Tab {
  id: string;
  url: string;
  isBrowsing: boolean;
  history: string[];
  historyIndex: number;
  title: string;
}

// --- Components ---

const Navbar = ({ 
  activeTab, 
  onGo, 
  onBack, 
  onForward, 
  onRefresh, 
  onOpenSettings,
  onNewTab,
  tabs,
  onSwitchTab,
  onCloseTab,
  settings
}: any) => {
  const [inputValue, setInputValue] = useState(activeTab?.url || '');

  useEffect(() => {
    setInputValue(activeTab?.url || '');
  }, [activeTab?.url]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSound('success');
    onGo(inputValue);
  };

  const handleTabSwitch = (id: string) => {
    playSound('switch');
    onSwitchTab(id);
  };

  const handleNewTab = () => {
    playSound('pop');
    onNewTab();
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass h-28 flex flex-col px-6">
      {/* Top Row: Tabs */}
      <div className="h-12 flex items-center gap-2 overflow-x-auto no-scrollbar pt-2">
        {tabs.map((tab: Tab) => (
          <motion.div 
            key={tab.id}
            layoutId={tab.id}
            onClick={() => handleTabSwitch(tab.id)}
            className={`flex items-center gap-3 px-4 py-1.5 rounded-2xl cursor-pointer transition-all min-w-[140px] max-w-[220px] group relative ${
              activeTab?.id === tab.id ? 'bg-apple-dark dark:bg-white text-white dark:text-apple-dark shadow-lg' : 'hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            <Globe size={14} className={activeTab?.id === tab.id ? 'text-apple-blue' : 'text-black/40'} />
            <span className="text-xs font-bold truncate flex-1">
              {tab.isBrowsing ? (tab.title || tab.url || 'New Tab') : 'Hunsy Start'}
            </span>
            <button 
              onClick={(e) => { e.stopPropagation(); playSound('click'); onCloseTab(tab.id); }}
              className={`p-1 rounded-full hover:bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity ${
                tabs.length === 1 ? 'hidden' : ''
              }`}
            >
              <X size={12} />
            </button>
            {activeTab?.id === tab.id && (
              <motion.div 
                layoutId="active-tab-indicator"
                className="absolute inset-0 border-2 border-apple-blue/30 rounded-2xl pointer-events-none"
                initial={false}
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
          </motion.div>
        ))}
        <button 
          onClick={handleNewTab}
          className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors active:scale-90"
        >
          <Plus size={18} />
        </button>
      </div>

      {/* Bottom Row: Controls */}
      <div className="h-16 flex items-center gap-6">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => { playSound('click'); onBack(); }} 
            disabled={activeTab?.historyIndex <= 0 && !activeTab?.isBrowsing}
            className="p-2.5 hover:bg-black/5 dark:hover:bg-white/5 rounded-2xl transition-colors disabled:opacity-20 active:scale-90"
          >
            <ArrowLeft size={20} />
          </button>
          <button 
            onClick={() => { playSound('click'); onForward(); }} 
            disabled={activeTab?.historyIndex >= activeTab?.history.length - 1}
            className="p-2.5 hover:bg-black/5 dark:hover:bg-white/5 rounded-2xl transition-colors disabled:opacity-20 active:scale-90"
          >
            <ArrowRight size={20} />
          </button>
          <button onClick={() => { playSound('click'); onRefresh(); }} className="p-2.5 hover:bg-black/5 dark:hover:bg-white/5 rounded-2xl transition-colors active:scale-90">
            <RotateCcw size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 max-w-3xl relative group">
          <div className="absolute left-5 top-1/2 -translate-y-1/2 text-black/30 dark:text-white/30 group-focus-within:text-apple-blue transition-colors">
            <Lock size={16} />
          </div>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={`Search with ${settings.searchEngine} or enter URL`}
            className="w-full bg-[#F5F5F7] dark:bg-[#2C2C2E] rounded-2xl pl-12 pr-14 text-sm h-11 font-medium outline-none focus:ring-4 focus:ring-apple-blue/10 transition-all"
          />
          <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-apple-dark dark:bg-apple-blue text-white rounded-xl transition-all hover:scale-105 active:scale-95">
            <ChevronRight size={18} />
          </button>
        </form>

        <div className="flex items-center gap-3">
          <button onClick={() => playSound('click')} className="p-2.5 hover:bg-black/5 dark:hover:bg-white/5 rounded-2xl transition-colors hidden md:block active:scale-90">
            <Star size={20} />
          </button>
          <button onClick={() => playSound('click')} className="p-2.5 hover:bg-black/5 dark:hover:bg-white/5 rounded-2xl transition-colors hidden md:block active:scale-90">
            <History size={20} />
          </button>
          <button onClick={() => { playSound('pop'); onOpenSettings(); }} className="p-2.5 hover:bg-black/5 dark:hover:bg-white/5 rounded-2xl transition-colors active:scale-90">
            <Settings size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
};

const SettingsModal = ({ isOpen, onClose, onClearHistory, settings, onUpdateSettings }: any) => {
  const [activeSection, setActiveSection] = useState('general');

  const sections = [
    { id: 'general', label: 'General', icon: <Settings size={16} /> },
    { id: 'privacy', label: 'Privacy', icon: <Shield size={16} /> },
    { id: 'appearance', label: 'Appearance', icon: <Monitor size={16} /> },
    { id: 'about', label: 'About', icon: <Info size={16} /> },
  ];

  if (!isOpen) return null;

  const updateSetting = (key: keyof Settings, value: any) => {
    onUpdateSettings({ ...settings, [key]: value });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/20 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-2xl h-[500px] bg-white rounded-[32px] shadow-2xl overflow-hidden flex border border-black/5"
      >
        {/* Sidebar */}
        <div className="w-48 bg-[#F5F5F7] border-right border-black/5 p-4 flex flex-col gap-1">
          <div className="px-4 py-4 mb-2">
            <h2 className="font-display font-bold text-xl">Settings</h2>
          </div>
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeSection === section.id ? 'bg-white shadow-sm text-blue-600' : 'hover:bg-black/5 text-black/60'
              }`}
            >
              {section.icon}
              {section.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 p-8 overflow-y-auto">
          <div className="flex justify-between items-start mb-8">
            <h3 className="text-2xl font-bold capitalize">{activeSection}</h3>
            <button onClick={onClose} className="p-2 hover:bg-black/5 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>

          <AnimatePresence mode="wait">
            {activeSection === 'general' && (
              <motion.div 
                key="general"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-black/40 uppercase tracking-wider">Search Engine</label>
                  <select 
                    value={settings.searchEngine}
                    onChange={(e) => updateSetting('searchEngine', e.target.value)}
                    className="w-full apple-input text-sm"
                  >
                    <option value="Google">Google</option>
                    <option value="DuckDuckGo">DuckDuckGo</option>
                    <option value="Bing">Bing</option>
                    <option value="Brave">Brave</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-black/40 uppercase tracking-wider">User Agent</label>
                  <select 
                    value={settings.userAgent}
                    onChange={(e) => updateSetting('userAgent', e.target.value)}
                    className="w-full apple-input text-sm"
                  >
                    <option value="default">Default (Chrome/120)</option>
                    <option value="safari">Safari (macOS)</option>
                    <option value="firefox">Firefox (Windows)</option>
                    <option value="mobile">iPhone (iOS)</option>
                  </select>
                </div>
                <div 
                  onClick={() => updateSetting('blockPopups', !settings.blockPopups)}
                  className="flex items-center justify-between p-4 bg-[#F5F5F7] rounded-2xl cursor-pointer hover:bg-black/5 transition-colors"
                >
                  <div>
                    <h4 className="font-semibold">Block Pop-ups</h4>
                    <p className="text-xs text-black/40">Prevent websites from opening new windows</p>
                  </div>
                  <div className={`w-10 h-5 rounded-full relative transition-colors ${settings.blockPopups ? 'bg-blue-500' : 'bg-black/10'}`}>
                    <motion.div 
                      animate={{ x: settings.blockPopups ? 20 : 2 }}
                      className="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm" 
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {activeSection === 'privacy' && (
              <motion.div 
                key="privacy"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div 
                  onClick={() => updateSetting('adBlock', !settings.adBlock)}
                  className="flex items-center justify-between p-4 bg-[#F5F5F7] rounded-2xl cursor-pointer hover:bg-black/5 transition-colors"
                >
                  <div>
                    <h4 className="font-semibold">Ad Blocker</h4>
                    <p className="text-xs text-black/40">Strip common ads and tracking scripts</p>
                  </div>
                  <div className={`w-10 h-5 rounded-full relative transition-colors ${settings.adBlock ? 'bg-blue-500' : 'bg-black/10'}`}>
                    <motion.div 
                      animate={{ x: settings.adBlock ? 20 : 2 }}
                      className="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm" 
                    />
                  </div>
                </div>
                <div 
                  onClick={() => updateSetting('doNotTrack', !settings.doNotTrack)}
                  className="flex items-center justify-between p-4 bg-[#F5F5F7] rounded-2xl cursor-pointer hover:bg-black/5 transition-colors"
                >
                  <div>
                    <h4 className="font-semibold">Do Not Track</h4>
                    <p className="text-xs text-black/40">Request websites not to track you</p>
                  </div>
                  <div className={`w-10 h-5 rounded-full relative transition-colors ${settings.doNotTrack ? 'bg-blue-500' : 'bg-black/10'}`}>
                    <motion.div 
                      animate={{ x: settings.doNotTrack ? 20 : 2 }}
                      className="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm" 
                    />
                  </div>
                </div>
                <div className="p-4 bg-red-50 rounded-2xl border border-red-100">
                  <h4 className="font-semibold text-red-600 mb-1">Danger Zone</h4>
                  <p className="text-xs text-red-500/70 mb-4">These actions cannot be undone.</p>
                  <button 
                    onClick={onClearHistory}
                    className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-xl text-sm font-medium hover:bg-red-700 transition-colors"
                  >
                    <Trash2 size={14} />
                    Clear Browsing History
                  </button>
                </div>
              </motion.div>
            )}

            {activeSection === 'appearance' && (
              <motion.div 
                key="appearance"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-3 gap-4">
                  <button 
                    onClick={() => updateSetting('theme', 'light')}
                    className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${settings.theme === 'light' ? 'border-blue-500 bg-blue-50/50' : 'border-black/5 hover:bg-black/5'}`}
                  >
                    <Sun size={24} className={settings.theme === 'light' ? 'text-blue-600' : 'text-black/40'} />
                    <span className="text-xs font-semibold">Light</span>
                  </button>
                  <button 
                    onClick={() => updateSetting('theme', 'dark')}
                    className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${settings.theme === 'dark' ? 'border-blue-500 bg-blue-50/50' : 'border-black/5 hover:bg-black/5'}`}
                  >
                    <Moon size={24} className={settings.theme === 'dark' ? 'text-blue-600' : 'text-black/40'} />
                    <span className="text-xs font-semibold">Dark</span>
                  </button>
                  <button 
                    onClick={() => updateSetting('theme', 'system')}
                    className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${settings.theme === 'system' ? 'border-blue-500 bg-blue-50/50' : 'border-black/5 hover:bg-black/5'}`}
                  >
                    <Monitor size={24} className={settings.theme === 'system' ? 'text-blue-600' : 'text-black/40'} />
                    <span className="text-xs font-semibold">System</span>
                  </button>
                </div>
              </motion.div>
            )}

            {activeSection === 'about' && (
              <motion.div 
                key="about"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-center py-8"
              >
                <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
                  <span className="text-white font-display font-bold text-2xl">H</span>
                </div>
                <h4 className="text-xl font-bold mb-1">Hunsy Browser</h4>
                <p className="text-sm text-black/40 mb-6">Version 1.2.0 (Pro Grade)</p>
                <div className="flex justify-center gap-4">
                  <button className="flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline">
                    Website <ExternalLink size={10} />
                  </button>
                  <button className="flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline">
                    Twitter <ExternalLink size={10} />
                  </button>
                  <button className="flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline">
                    GitHub <ExternalLink size={10} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

// Sound Utility
const playSound = (type: 'click' | 'pop' | 'switch' | 'success') => {
  const sounds = {
    click: 'https://www.soundjay.com/buttons/sounds/button-16.mp3',
    pop: 'https://www.soundjay.com/buttons/sounds/button-3.mp3',
    switch: 'https://www.soundjay.com/buttons/sounds/button-4.mp3',
    success: 'https://www.soundjay.com/buttons/sounds/button-09.mp3'
  };
  const audio = new Audio(sounds[type]);
  audio.volume = 0.2;
  audio.play().catch(() => {}); // Ignore errors if browser blocks autoplay
};

const LandingPage = ({ onGo }: { onGo: (url: string) => void }) => {
  const [query, setQuery] = useState('');

  const quickLinks = [
    { name: 'Google', url: 'https://google.com', icon: 'https://www.google.com/favicon.ico', color: 'bg-blue-50' },
    { name: 'YouTube', url: 'https://youtube.com', icon: 'https://www.youtube.com/favicon.ico', color: 'bg-red-50' },
    { name: 'Wikipedia', url: 'https://wikipedia.org', icon: 'https://en.wikipedia.org/favicon.ico', color: 'bg-gray-50' },
    { name: 'Reddit', url: 'https://reddit.com', icon: 'https://www.reddit.com/favicon.ico', color: 'bg-orange-50' },
    { name: 'GitHub', url: 'https://github.com', icon: 'https://github.com/favicon.ico', color: 'bg-zinc-100' },
  ];

  const handleLinkClick = (url: string) => {
    playSound('pop');
    onGo(url);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 flex flex-col items-center mesh-gradient">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-16"
      >
        <motion.div 
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => playSound('click')}
          className="w-24 h-24 bg-apple-dark dark:bg-white rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-2xl animate-float cursor-pointer"
        >
          <span className="text-white dark:text-apple-dark font-display font-extrabold text-5xl">H</span>
        </motion.div>
        <h1 className="text-6xl md:text-8xl font-display font-extrabold tracking-tight mb-6 leading-tight">
          The Web, <br /> 
          <span className="gradient-text">Unfiltered.</span>
        </h1>
        <p className="text-xl md:text-2xl text-black/50 dark:text-white/50 max-w-2xl mx-auto font-medium">
          Experience a faster, safer, and more private internet. <br className="hidden md:block" />
          Hunsy is your gateway to the open web.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="w-full max-w-3xl mb-20"
      >
        <form 
          onSubmit={(e) => { e.preventDefault(); playSound('success'); onGo(query); }}
          className="relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-apple-blue to-purple-600 rounded-[2rem] blur opacity-20 group-focus-within:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative flex items-center bg-white dark:bg-[#1C1C1E] rounded-[2rem] shadow-2xl border border-black/5 dark:border-white/5 p-2">
            <div className="pl-6 text-black/30 dark:text-white/30">
              <Search size={24} />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter a URL or search the web..."
              className="flex-1 h-16 bg-transparent px-6 text-xl outline-none placeholder:text-black/20 dark:placeholder:text-white/20"
            />
            <button 
              type="submit"
              className="bg-apple-dark dark:bg-apple-blue text-white px-10 h-16 rounded-[1.5rem] font-bold text-lg hover:brightness-125 transition-all shadow-lg active:scale-95"
            >
              Go
            </button>
          </div>
        </form>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-8 w-full max-w-5xl">
        {quickLinks.map((link, i) => (
          <motion.button
            key={link.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.1 }}
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleLinkClick(link.url)}
            className="apple-card group p-8 flex flex-col items-center"
          >
            <div className={`w-16 h-16 ${link.color} dark:bg-white/5 rounded-3xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500 shadow-sm`}>
              <img src={link.icon} alt={link.name} className="w-8 h-8 rounded-lg" referrerPolicy="no-referrer" />
            </div>
            <span className="font-bold text-sm tracking-tight">{link.name}</span>
          </motion.button>
        ))}
      </div>

      <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-10 w-full max-w-6xl">
        <FeatureCard 
          icon={<Shield className="text-blue-500" size={32} />}
          title="Privacy Engine"
          description="Military-grade encryption and automatic tracker stripping keep your data yours."
          delay={0.6}
        />
        <FeatureCard 
          icon={<Zap className="text-amber-500" size={32} />}
          title="Warp Speed"
          description="Our optimized proxy nodes ensure zero latency browsing even on heavy sites."
          delay={0.7}
        />
        <FeatureCard 
          icon={<Globe className="text-emerald-500" size={32} />}
          title="Global Nodes"
          description="Access content from any region with our distributed global network."
          delay={0.8}
        />
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, description, delay }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="apple-card p-10 group cursor-default"
  >
    <div className="w-16 h-16 bg-apple-gray dark:bg-white/5 rounded-[1.5rem] flex items-center justify-center mb-8 group-hover:rotate-12 transition-transform duration-500">
      {icon}
    </div>
    <h3 className="text-2xl font-bold mb-4 tracking-tight">{title}</h3>
    <p className="text-black/50 dark:text-white/50 leading-relaxed font-medium">{description}</p>
  </motion.div>
);

export default function App() {
  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem('hunsy_settings');
    return saved ? JSON.parse(saved) : {
      searchEngine: 'Google',
      blockPopups: true,
      doNotTrack: true,
      theme: 'light',
      adBlock: true,
      userAgent: 'default'
    };
  });

  const [tabs, setTabs] = useState<Tab[]>([
    { id: '1', url: '', isBrowsing: false, history: [], historyIndex: -1, title: 'New Tab' }
  ]);
  const [activeTabId, setActiveTabId] = useState('1');
  const [showSettings, setShowSettings] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    localStorage.setItem('hunsy_settings', JSON.stringify(settings));
    // Apply theme
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (settings.theme === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.classList.toggle('dark', isDark);
    }
  }, [settings]);

  const activeTab = tabs.find(t => t.id === activeTabId) || tabs[0];

  const updateActiveTab = (updates: Partial<Tab>) => {
    setTabs(prev => prev.map(t => t.id === activeTabId ? { ...t, ...updates } : t));
  };

  const handleGo = (url: string) => {
    if (!url) return;
    
    let formattedUrl = url;
    if (!url.startsWith('http')) {
      if (url.includes('.') && !url.includes(' ')) {
        formattedUrl = `https://${url}`;
      } else {
        const engines: Record<string, string> = {
          Google: 'https://www.google.com/search?q=',
          DuckDuckGo: 'https://duckduckgo.com/?q=',
          Bing: 'https://www.bing.com/search?q=',
          Brave: 'https://search.brave.com/search?q='
        };
        const baseUrl = engines[settings.searchEngine] || engines.Google;
        formattedUrl = `${baseUrl}${encodeURIComponent(url)}`;
      }
    }

    const newHistory = activeTab.history.slice(0, activeTab.historyIndex + 1);
    newHistory.push(formattedUrl);

    updateActiveTab({
      url: formattedUrl,
      isBrowsing: true,
      history: newHistory,
      historyIndex: newHistory.length - 1,
      title: formattedUrl.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]
    });
  };

  const handleBack = () => {
    if (activeTab.historyIndex > 0) {
      const newIndex = activeTab.historyIndex - 1;
      const prevUrl = activeTab.history[newIndex];
      updateActiveTab({
        historyIndex: newIndex,
        url: prevUrl,
        title: prevUrl.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]
      });
    } else {
      updateActiveTab({
        isBrowsing: false,
        url: '',
        title: 'New Tab'
      });
    }
  };

  const handleForward = () => {
    if (activeTab.historyIndex < activeTab.history.length - 1) {
      const newIndex = activeTab.historyIndex + 1;
      const nextUrl = activeTab.history[newIndex];
      updateActiveTab({
        historyIndex: newIndex,
        url: nextUrl,
        title: nextUrl.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]
      });
    }
  };

  const handleRefresh = () => {
    if (iframeRef.current) {
      iframeRef.current.src = iframeRef.current.src;
    }
  };

  const handleNewTab = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    const newTab: Tab = { id: newId, url: '', isBrowsing: false, history: [], historyIndex: -1, title: 'New Tab' };
    setTabs([...tabs, newTab]);
    setActiveTabId(newId);
  };

  const handleCloseTab = (id: string) => {
    if (tabs.length === 1) return;
    const newTabs = tabs.filter(t => t.id !== id);
    setTabs(newTabs);
    if (activeTabId === id) {
      setActiveTabId(newTabs[newTabs.length - 1].id);
    }
  };

  const handleClearHistory = () => {
    updateActiveTab({
      history: [],
      historyIndex: -1
    });
    alert('History cleared successfully.');
  };

  // Construct proxy URL with settings
  const getProxyUrl = (url: string) => {
    const params = new URLSearchParams({
      url,
      adblock: settings.adBlock.toString(),
      ua: settings.userAgent,
      dnt: settings.doNotTrack.toString()
    });
    return `/api/proxy?${params.toString()}`;
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] dark:bg-[#1C1C1E] dark:text-white transition-colors duration-300">
      <Navbar 
        activeTab={activeTab}
        tabs={tabs}
        onGo={handleGo} 
        onBack={handleBack}
        onForward={handleForward}
        onRefresh={handleRefresh}
        onOpenSettings={() => setShowSettings(true)}
        onNewTab={handleNewTab}
        onSwitchTab={setActiveTabId}
        onCloseTab={handleCloseTab}
        settings={settings}
      />

      <main className="h-screen pt-28">
        <AnimatePresence mode="wait">
          {!activeTab.isBrowsing ? (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full overflow-y-auto no-scrollbar"
            >
              <LandingPage onGo={handleGo} />
            </motion.div>
          ) : (
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="h-full w-full bg-white dark:bg-black relative"
            >
              <iframe
                ref={iframeRef}
                src={getProxyUrl(activeTab.url)}
                className="w-full h-full border-none"
                title="Hunsy Browser"
              />
              {/* Proxy Indicator Overlay */}
              <div className="absolute top-4 right-4 pointer-events-none">
                <div className="glass px-4 py-2 rounded-2xl flex items-center gap-2 shadow-2xl">
                  <div className="w-2 h-2 bg-apple-blue rounded-full animate-pulse" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-black/40 dark:text-white/40">Proxied via Hunsy</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {showSettings && (
          <SettingsModal 
            isOpen={showSettings} 
            onClose={() => setShowSettings(false)} 
            onClearHistory={handleClearHistory}
            settings={settings}
            onUpdateSettings={setSettings}
          />
        )}
      </AnimatePresence>

      {/* Footer / Status Bar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 px-6 py-3 glass rounded-[2rem] shadow-2xl flex items-center gap-6 text-xs font-bold text-black/60 dark:text-white/60 z-50">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
          <span className="tracking-tight">Secure Node: US-EAST-1</span>
        </div>
        <div className="w-px h-4 bg-black/10 dark:bg-white/10" />
        <div className="flex items-center gap-2">
          <Lock size={14} className="text-apple-blue" />
          <span className="tracking-tight">End-to-End Encrypted</span>
        </div>
        <div className="w-px h-4 bg-black/10 dark:bg-white/10" />
        <div className="flex items-center gap-2">
          <Shield size={14} className={settings.adBlock ? 'text-apple-blue' : 'text-black/20'} />
          <span className="tracking-tight">{settings.adBlock ? 'AdBlock Active' : 'AdBlock Disabled'}</span>
        </div>
      </div>
    </div>
  );
}
