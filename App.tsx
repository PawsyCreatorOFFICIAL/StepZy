
import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutGrid, 
  Sparkles, 
  Library, 
  Settings as SettingsIcon, 
  BarChart3, 
  PlusCircle, 
  RefreshCcw,
  Zap,
  Music,
  ArrowRight,
  LogOut,
  User,
  Mail,
  Lock,
  History,
  PlayCircle,
  ChevronRight,
  Volume2,
  Camera,
  Shield,
  Bell,
  Monitor,
  Link as LinkIcon,
  Crown,
  CreditCard,
  AlertCircle,
  CheckCircle2,
  Image as ImageIcon,
  Upload,
  X,
  Globe,
  Lock as LockIcon
} from 'lucide-react';
import { 
  XAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { MusicProvider } from './types';
import { MOCK_PLAYLISTS, MOCK_STATS } from './constants';
import { geminiService, GeneratedPlaylist } from './services/geminiService';
import { tidalService } from './services/tidalService';

type SubscriptionTier = 'Free' | 'Gold' | 'Platinum';

interface Account {
  name: string;
  email: string;
  password: string;
  avatar: string;
  tier: SubscriptionTier;
  isTidalConnected: boolean;
}

// --- Onboarding / Auth Components ---
const AuthWall = ({ onAuth, isLogin, setIsLogin }: { 
  onAuth: (account: Account) => void, 
  isLogin: boolean, 
  setIsLogin: (val: boolean) => void 
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<React.ReactNode | null>(null);

  const getAccounts = (): Account[] => {
    const data = localStorage.getItem('stepzy_accounts');
    return data ? JSON.parse(data) : [];
  };

  const saveAccount = (acc: Account) => {
    const accounts = getAccounts();
    const index = accounts.findIndex(a => a.email === acc.email);
    if (index > -1) {
      accounts[index] = acc;
    } else {
      accounts.push(acc);
    }
    localStorage.setItem('stepzy_accounts', JSON.stringify(accounts));
  };

  const validatePassword = (pass: string) => {
    if (pass.length < 8) return "Min 8 characters required.";
    if (pass.length > 30) return "Max 30 characters allowed.";
    if (!/[A-Z]/.test(pass)) return "Must contain an uppercase letter.";
    if (!/[a-z]/.test(pass)) return "Must contain a lowercase letter.";
    if (!/[0-9]/.test(pass)) return "Must contain a number.";
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(pass)) return "Must contain a special character.";
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    setTimeout(() => {
      const accounts = getAccounts();
      const existingAccount = accounts.find(a => a.email.toLowerCase() === email.toLowerCase());

      if (isLogin) {
        if (!existingAccount) {
          setError(<span className="font-bold">Lo Sentimos, Pero Esta Cuenta NO EXISTE</span>);
          setLoading(false);
          return;
        }
        if (existingAccount.password !== password) {
          setError("Contraseña incorrecta.");
          setLoading(false);
          return;
        }
        onAuth(existingAccount);
      } else {
        if (existingAccount) {
          setError("This email is already registered.");
          setLoading(false);
          return;
        }
        const passError = validatePassword(password);
        if (passError) {
          setError(passError);
          setLoading(false);
          return;
        }
        const newAccount: Account = {
          name,
          email,
          password,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
          tier: 'Free',
          isTidalConnected: false
        };
        saveAccount(newAccount);
        onAuth(newAccount);
      }
      setLoading(false);
    }, 1200);
  };

  const passwordReqs = [
    { label: '8-30 Characters', met: password.length >= 8 && password.length <= 30 },
    { label: 'Upper & Lowercase', met: /[A-Z]/.test(password) && /[a-z]/.test(password) },
    { label: 'Number (0-9)', met: /[0-9]/.test(password) },
    { label: 'Special (!@#...)', met: /[!@#$%^&*(),.?":{}|<>]/.test(password) },
  ];

  return (
    <div className="w-full max-w-lg relative z-10 animate-in fade-in zoom-in-95 duration-700">
      <div className="bg-slate-900/40 backdrop-blur-2xl border border-slate-800/50 p-8 md:p-10 rounded-[40px] shadow-2xl">
        <div className="mb-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-2">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-slate-500 text-sm">Experience TIDAL HiFi curated by ChatGPT.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4 flex items-center gap-3 text-red-400 text-sm animate-in shake">
              <AlertCircle size={18} />
              <p>{error}</p>
            </div>
          )}

          {!isLogin && (
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-cyan-400 transition-colors" size={18} />
              <input 
                required
                type="text" 
                placeholder="Full Name" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
              />
            </div>
          )}
          
          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-cyan-400 transition-colors" size={18} />
            <input 
              required 
              type="email" 
              placeholder="Email Address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all" 
            />
          </div>

          <div className="space-y-3">
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-cyan-400 transition-colors" size={18} />
              <input 
                required 
                type="password" 
                placeholder="Secure Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full bg-slate-950/50 border ${error && password ? 'border-red-500/50' : 'border-slate-800'} rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all`} 
              />
            </div>

            {!isLogin && (
              <div className="grid grid-cols-2 gap-2 px-1">
                {passwordReqs.map((req, idx) => (
                  <div key={idx} className={`flex items-center gap-1 text-[9px] font-bold uppercase tracking-tight transition-colors ${req.met ? 'text-green-500' : 'text-slate-600'}`}>
                    {req.met ? <CheckCircle2 size={10} /> : <div className="w-2 h-2 rounded-full border border-slate-700" />}
                    {req.label}
                  </div>
                ))}
              </div>
            )}
          </div>

          <button disabled={loading} className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-black py-4 rounded-2xl shadow-xl transition-all flex items-center justify-center gap-3 text-lg mt-4 active:scale-95 disabled:opacity-50">
            {loading ? <RefreshCcw className="animate-spin" size={24} /> : (isLogin ? 'Sign In' : 'Secure Join')}
            {!loading && <ChevronRight size={24} />}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button onClick={() => { setIsLogin(!isLogin); setError(null); }} className="text-slate-500 text-sm hover:text-cyan-400 transition-colors font-bold uppercase tracking-widest">
            {isLogin ? "Need an account? Create one" : "Already a member? Sign in"}
          </button>
        </div>
      </div>
    </div>
  );
};

const TidalLinkStep = ({ onLink }: { onLink: () => void }) => {
  const [linking, setLinking] = useState(false);

  const handleLink = async () => {
    setLinking(true);
    const result = await tidalService.connect();
    if (result.success) {
      onLink();
    }
    setLinking(false);
  };

  return (
    <div className="w-full max-w-lg relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="bg-slate-900/40 backdrop-blur-2xl border border-slate-800/50 p-10 rounded-[40px] shadow-2xl text-center">
        <div className="w-24 h-24 bg-cyan-600/10 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-cyan-500/20 shadow-inner">
          <LinkIcon className="text-cyan-500" size={40} />
        </div>
        <h2 className="text-3xl font-black text-white mb-4 tracking-tight">Mandatory TIDAL Link</h2>
        <p className="text-slate-400 mb-10 leading-relaxed font-medium">
          StepZy is built exclusively for TIDAL. You must link your account to architect your soundscapes.
        </p>
        <button 
          onClick={handleLink}
          disabled={linking}
          className="w-full bg-white text-slate-950 font-black py-5 rounded-[24px] shadow-2xl flex items-center justify-center gap-4 text-xl hover:bg-cyan-50 transition-all active:scale-95 disabled:opacity-50"
        >
          {linking ? <RefreshCcw className="animate-spin" /> : <img src="https://cdn-icons-png.flaticon.com/512/6034/6034033.png" className="w-6 h-6 invert" />}
          {linking ? 'Linking Account...' : 'Connect to TIDAL'}
        </button>
        <p className="mt-6 text-[10px] text-slate-600 font-bold uppercase tracking-[0.2em]">StepZy requires an active TIDAL account</p>
      </div>
    </div>
  );
};

// --- Main Navigation & UI Components ---
const SidebarItem = ({ icon: Icon, label, active, onClick }: { icon: any, label: string, active?: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-200 ${
      active ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30' : 'text-slate-500 hover:bg-slate-800 hover:text-slate-200'
    }`}
  >
    <Icon size={20} />
    <span className="font-bold text-sm">{label}</span>
  </button>
);

const Sidebar = ({ activeTab, setActiveTab, onLogout }: any) => (
  <aside className="hidden lg:flex w-72 h-screen flex-col border-r border-slate-800/50 bg-[#020617] sticky top-0 p-6 space-y-8">
    <div className="flex items-center gap-3 px-2">
      <div className="bg-cyan-600 p-2.5 rounded-xl shadow-lg shadow-cyan-600/20">
        <Music className="text-white" size={24} />
      </div>
      <h1 className="text-2xl font-black tracking-tighter text-white">StepZy</h1>
    </div>
    <nav className="flex-1 space-y-2">
      <SidebarItem icon={LayoutGrid} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
      <SidebarItem icon={Sparkles} label="AI Creator" active={activeTab === 'studio'} onClick={() => setActiveTab('studio')} />
      <SidebarItem icon={Library} label="TIDAL Library" active={activeTab === 'library'} onClick={() => setActiveTab('library')} />
      <SidebarItem icon={BarChart3} label="Analytics" active={activeTab === 'stats'} onClick={() => setActiveTab('stats')} />
    </nav>
    <div className="space-y-4 pt-6 border-t border-slate-800/50">
      <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-[0.25em] px-4">System</h4>
      <div className="space-y-1">
        <SidebarItem icon={SettingsIcon} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
        <SidebarItem icon={LogOut} label="Log Out" onClick={onLogout} />
      </div>
    </div>
  </aside>
);

const Navbar = ({ user, avatar, tier, onLogout, onOpenSettings }: { user: string, avatar: string, tier: SubscriptionTier, onLogout: () => void, onOpenSettings: (subTab?: string) => void }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const getTierColor = (t: SubscriptionTier) => {
    if (t === 'Platinum') return 'text-cyan-400';
    if (t === 'Gold') return 'text-yellow-400';
    return 'text-slate-400';
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-5 bg-[#020617]/80 backdrop-blur-xl border-b border-slate-800/50">
      <div className="flex items-center gap-8">
        <h2 className="hidden md:block text-slate-400 text-sm font-bold uppercase tracking-[0.2em]">StepZy</h2>
        <div className="hidden lg:flex items-center gap-2 text-xs font-bold text-cyan-400 bg-cyan-500/10 px-3 py-1.5 rounded-lg border border-cyan-500/20">
          <Sparkles size={14} />
          AI POWERED TIDAL
        </div>
      </div>
      
      <div className="relative" ref={menuRef}>
        <div 
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center gap-4 bg-slate-900/50 rounded-2xl pl-4 pr-1.5 py-1.5 border border-slate-800/50 cursor-pointer hover:bg-slate-800 transition-all group"
        >
          <div className="flex flex-col items-end">
            <span className="text-xs font-black text-white group-hover:text-cyan-400 transition-colors">{user}</span>
            <span className={`text-[9px] font-bold uppercase tracking-tighter ${getTierColor(tier)}`}>{tier} Tier</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-cyan-600 flex items-center justify-center text-white shadow-lg overflow-hidden border-2 border-slate-800">
            <img src={avatar} alt="User" />
          </div>
        </div>

        {menuOpen && (
          <div className="absolute right-0 mt-3 w-64 bg-slate-900 border border-slate-800 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden animate-in fade-in slide-in-from-top-2 z-50">
            <div className="p-4 border-b border-slate-800 bg-slate-950/50">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">TIDAL Account</p>
              <p className="text-sm font-bold text-white truncate">{user}</p>
            </div>
            <div className="p-2">
              <button onClick={() => { onOpenSettings('subscription'); setMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-300 hover:bg-slate-800 rounded-2xl transition-all text-left">
                <Crown size={18} className={tier !== 'Free' ? 'text-yellow-500' : 'text-slate-500'} /> Subscription
              </button>
            </div>
            <div className="p-2 border-t border-slate-800">
              <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 rounded-2xl transition-all text-left">
                <LogOut size={18} /> Log Out
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

// --- Main App ---
export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isTidalConnected, setIsTidalConnected] = useState(false);
  const [subscriptionTier, setSubscriptionTier] = useState<SubscriptionTier>('Free');
  const [user, setUser] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userAvatar, setUserAvatar] = useState('https://api.dicebear.com/7.x/avataaars/svg?seed=Explorer');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [settingsSection, setSettingsSection] = useState('subscription');
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncSuccess, setSyncSuccess] = useState(false);
  const [generationResult, setGenerationResult] = useState<GeneratedPlaylist | null>(null);
  const [generatedCover, setGeneratedCover] = useState<string | null>(null);
  const [isLogin, setIsLogin] = useState(true);

  // Customization modal states
  const [showSyncModal, setShowSyncModal] = useState(false);
  const [customPlaylistName, setCustomPlaylistName] = useState('');
  const [customPlaylistDescription, setCustomPlaylistDescription] = useState('');
  const [isPublicPlaylist, setIsPublicPlaylist] = useState(true);

  const coverInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const sessionEmail = localStorage.getItem('stepzy_session_email');
    if (sessionEmail) {
      const accounts: Account[] = JSON.parse(localStorage.getItem('stepzy_accounts') || '[]');
      const account = accounts.find(a => a.email === sessionEmail);
      if (account) {
        setUser(account.name);
        setUserEmail(account.email);
        setUserAvatar(account.avatar);
        setSubscriptionTier(account.tier);
        setIsTidalConnected(account.isTidalConnected);
        setIsAuthenticated(true);
      }
    }
  }, []);

  const updateAccountInStore = (updatedFields: Partial<Account>) => {
    const accounts: Account[] = JSON.parse(localStorage.getItem('stepzy_accounts') || '[]');
    const index = accounts.findIndex(a => a.email === userEmail);
    if (index > -1) {
      accounts[index] = { ...accounts[index], ...updatedFields };
      localStorage.setItem('stepzy_accounts', JSON.stringify(accounts));
    }
  };

  const handleAuth = (account: Account) => {
    setUser(account.name);
    setUserEmail(account.email);
    setUserAvatar(account.avatar);
    setSubscriptionTier(account.tier);
    setIsTidalConnected(account.isTidalConnected);
    setIsAuthenticated(true);
    localStorage.setItem('stepzy_session_email', account.email);
  };

  const handleTidalLinked = () => {
    setIsTidalConnected(true);
    updateAccountInStore({ isTidalConnected: true });
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsTidalConnected(false);
    setUser('');
    setUserEmail('');
    localStorage.removeItem('stepzy_session_email');
  };

  const handleTierUpgrade = (tier: SubscriptionTier) => {
    setSubscriptionTier(tier);
    updateAccountInStore({ tier });
  };

  const handleGenerate = async () => {
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);
    setGenerationResult(null);
    setGeneratedCover(null);
    setSyncSuccess(false);
    try {
      const result = await geminiService.generatePlaylist(aiPrompt);
      if (result) {
        setGenerationResult(result);
        setCustomPlaylistName(result.title);
        setCustomPlaylistDescription(result.description);
      }
    } catch (error) {
      console.error("Gemini Error:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateCover = async () => {
    if (!generationResult) return;
    setIsGeneratingImage(true);
    try {
      const imageUrl = await geminiService.generateCoverImage(generationResult.suggestedAIPromptForCover);
      if (imageUrl) {
        setGeneratedCover(imageUrl);
      }
    } catch (error) {
      console.error("Gemini Image Error:", error);
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'cover' | 'profile') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        if (target === 'cover') {
          setGeneratedCover(base64);
        } else {
          setUserAvatar(base64);
          updateAccountInStore({ avatar: base64 });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSyncToTidal = async () => {
    if (!generationResult || isSyncing) return;
    setIsSyncing(true);

    const syncMetadata = {
      data: {
        attributes: {
          accessType: isPublicPlaylist ? "PUBLIC" : "PRIVATE",
          description: customPlaylistDescription || generationResult.description,
          name: customPlaylistName || generationResult.title
        },
        type: "playlists"
      }
    };

    console.log("StepZy: Syncing with metadata:", syncMetadata);

    try {
      const result = await tidalService.createPlaylist(generationResult, generatedCover);
      if (result.success) {
        setSyncSuccess(true);
        setShowSyncModal(false);
        // Reset studio after a delay or redirect
        setTimeout(() => {
          setSyncSuccess(false);
          setActiveTab('dashboard');
        }, 3000);
      }
    } catch (error) {
      console.error("Sync to TIDAL failed:", error);
    } finally {
      setIsSyncing(false);
    }
  };

  const renderSettings = () => (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4">
      <header>
        <h2 className="text-4xl font-black text-white tracking-tighter mb-2">System Configuration</h2>
        <p className="text-slate-500">Manage your StepZy AI settings.</p>
      </header>

      <div className="flex gap-2 p-1 bg-slate-900 border border-slate-800 rounded-2xl w-fit">
        {['subscription', 'tidal'].map(t => (
          <button 
            key={t}
            onClick={() => setSettingsSection(t)}
            className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
              settingsSection === t ? 'bg-cyan-600 text-white shadow-lg' : 'text-slate-500 hover:text-white'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          {settingsSection === 'subscription' && (
            <div className="space-y-6">
              <section className="bg-slate-900/40 border border-slate-800 rounded-[32px] p-8 space-y-6 animate-in fade-in">
                <h3 className="text-xl font-bold text-white flex items-center gap-3">
                  <Crown size={20} className="text-cyan-500" /> Select Your Tier
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  {[
                    { id: 'Free', price: '$0.00', desc: 'Basic AI curation, standard quality exports.', color: 'text-slate-400' },
                    { id: 'Gold', price: '$9.99', desc: 'Advanced AI mapping, unlimited playlist themes.', color: 'text-yellow-400' },
                    { id: 'Platinum', price: '$14.99', desc: 'HiFi Mastering, real-time sync, priority engine.', color: 'text-cyan-400' }
                  ].map(tier => (
                    <button 
                      key={tier.id}
                      onClick={() => handleTierUpgrade(tier.id as SubscriptionTier)}
                      className={`p-6 rounded-[28px] border transition-all text-left flex items-center justify-between group ${
                        subscriptionTier === tier.id 
                        ? 'bg-cyan-600/10 border-cyan-500/50 shadow-lg' 
                        : 'bg-slate-950/50 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className={`font-black uppercase tracking-widest text-sm ${tier.color}`}>{tier.id}</h4>
                          {subscriptionTier === tier.id && <CheckCircle2 className="text-cyan-500" size={14} />}
                        </div>
                        <p className="text-xs text-slate-500 max-w-[200px] leading-relaxed">{tier.desc}</p>
                      </div>
                      <div className="text-right">
                        <span className="block text-xl font-black text-white">{tier.price}</span>
                        <span className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">per month</span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            </div>
          )}

          {settingsSection === 'tidal' && (
            <section className="bg-slate-900/40 border border-slate-800 rounded-[32px] p-8 space-y-6 animate-in fade-in">
              <h3 className="text-xl font-bold text-white flex items-center gap-3">
                <LinkIcon size={20} className="text-cyan-500" /> Linked TIDAL Account
              </h3>
              <div className="p-6 rounded-3xl bg-cyan-600/5 border border-cyan-500/20 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-950 rounded-2xl flex items-center justify-center p-2">
                    <img src="https://cdn-icons-png.flaticon.com/512/6034/6034033.png" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">TIDAL Connect Protocol</p>
                    <p className="text-[10px] text-green-500 font-bold uppercase tracking-widest">Linked & Authorized</p>
                  </div>
                </div>
                <button disabled className="px-5 py-2.5 bg-slate-800 rounded-xl text-[10px] font-black uppercase text-slate-500 opacity-50">Disconnect Restricted</button>
              </div>
              <p className="text-xs text-slate-600 italic px-2">Account linkage is mandatory for StepZy operations.</p>
            </section>
          )}
        </div>

        <div className="space-y-8">
          <section className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-[32px] p-8 shadow-2xl">
            <h3 className="text-sm font-black text-white uppercase tracking-[0.2em] mb-4">Mastery Metrics</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">AI Accuracy</span>
                <span className="text-xl font-black text-white">98.4%</span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-600 w-[98.4%]" />
              </div>
              <div className="flex justify-between items-end">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">TIDAL Sync</span>
                <span className="text-xl font-black text-white">0.4ms</span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-600 w-[10%]" />
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      <section className="relative overflow-hidden rounded-[50px] bg-gradient-to-br from-cyan-700 via-cyan-600 to-cyan-800 p-12 md:p-20 shadow-[0_40px_100px_-20px_rgba(8,145,178,0.3)] border border-white/10 group">
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[120%] opacity-10 rotate-12 group-hover:rotate-6 transition-transform duration-1000">
          <Sparkles size={500} className="text-white" />
        </div>
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 mb-8">
            <Volume2 className="text-white" size={16} />
            <span className="text-[10px] font-black text-white uppercase tracking-[0.3em]">AI TIDAL ARCHITECT</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter leading-[0.9]">
            Architect your soundscape.
          </h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <input 
                type="text" 
                placeholder="Describe a mood for your TIDAL library..." 
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (setActiveTab('studio'), handleGenerate())}
                className="w-full bg-white/10 backdrop-blur-xl border-2 border-white/20 rounded-[28px] py-6 px-8 text-white placeholder:text-cyan-200 focus:outline-none focus:ring-8 focus:ring-white/10 transition-all text-xl font-medium"
              />
              <Sparkles className="absolute right-8 top-1/2 -translate-y-1/2 text-white/50" size={28} />
            </div>
            <button onClick={() => { setActiveTab('studio'); handleGenerate(); }} className="bg-white text-cyan-700 font-black px-12 py-6 rounded-[28px] hover:bg-cyan-50 transition-all shadow-2xl active:scale-95 text-xl">
              Generate
            </button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
        <div className="xl:col-span-2 bg-slate-900/30 border border-slate-800/50 rounded-[40px] p-10">
          <h3 className="text-2xl font-black text-white mb-10 flex items-center gap-3">
            <BarChart3 size={24} className="text-cyan-400" />
            Library Activity
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_STATS}>
                <defs><linearGradient id="mainGraph" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0891b2" stopOpacity={0.4}/><stop offset="95%" stopColor="#0891b2" stopOpacity={0}/></linearGradient></defs>
                <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#1e293b" opacity={0.5} />
                <XAxis dataKey="month" stroke="#475569" fontSize={11} fontWeight="bold" />
                <Area type="monotone" dataKey="tracks" stroke="#22d3ee" fillOpacity={1} fill="url(#mainGraph)" strokeWidth={5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-slate-900/30 border border-slate-800/50 rounded-[40px] p-10 flex flex-col">
          <h3 className="text-2xl font-black text-white mb-8 flex items-center gap-3"><History size={24} className="text-cyan-400" /> Recent Exports</h3>
          <div className="space-y-4 flex-1 overflow-y-auto no-scrollbar">
            {MOCK_PLAYLISTS.filter(p => p.provider === MusicProvider.TIDAL).concat(MOCK_PLAYLISTS.slice(0, 3)).map(p => (
              <div key={p.id} className="flex items-center gap-5 group cursor-pointer hover:bg-slate-800/30 p-3 rounded-3xl transition-all border border-transparent hover:border-slate-800/50">
                <img src={p.imageUrl} className="w-16 h-16 rounded-2xl object-cover shadow-lg" />
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-white truncate text-base">{p.name}</h4>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">{p.trackCount} Tracks • TIDAL HiFi</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderStudio = () => (
    <div className="max-w-6xl mx-auto py-4 animate-in fade-in zoom-in-95 duration-700">
      {/* Synchronization Customization Modal */}
      {showSyncModal && (
        <div className="fixed inset-0 z-[300] bg-slate-950/90 backdrop-blur-2xl flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-[40px] shadow-2xl p-10 space-y-8 animate-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-black text-white tracking-tight">Sync Configuration</h3>
              <button onClick={() => setShowSyncModal(false)} className="text-slate-500 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="space-y-6">
              {/* Name Field */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Name</label>
                <input 
                  type="text" 
                  value={customPlaylistName}
                  onChange={(e) => setCustomPlaylistName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 px-6 text-white focus:border-cyan-500 transition-all font-bold"
                  placeholder="Enter playlist name..."
                />
              </div>

              {/* Description Field */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Description</label>
                <textarea 
                  value={customPlaylistDescription}
                  onChange={(e) => setCustomPlaylistDescription(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 px-6 text-white focus:border-cyan-500 transition-all font-medium h-24 resize-none text-sm"
                  placeholder="Tell TIDAL about this playlist..."
                />
              </div>

              {/* Public Toggle */}
              <div className="flex items-center justify-between p-6 bg-slate-950 rounded-3xl border border-slate-800">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-2xl ${isPublicPlaylist ? 'bg-cyan-500/10 text-cyan-400' : 'bg-slate-800 text-slate-500'} transition-colors`}>
                    {isPublicPlaylist ? <Globe size={20} /> : <LockIcon size={20} />}
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white">Public Playlist</h4>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{isPublicPlaylist ? 'Everyone can see' : 'Only you can see'}</p>
                  </div>
                </div>
                
                {/* Switch Component */}
                <button 
                  onClick={() => setIsPublicPlaylist(!isPublicPlaylist)}
                  className={`relative w-14 h-8 rounded-full transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-cyan-500/20 ${isPublicPlaylist ? 'bg-cyan-600' : 'bg-slate-700'}`}
                >
                  <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 shadow-lg ${isPublicPlaylist ? 'translate-x-6' : 'translate-x-0'}`} />
                  <span className="sr-only">Toggle visibility</span>
                  <div className="absolute inset-0 flex items-center justify-between px-2 pointer-events-none">
                    <span className={`text-[8px] font-black ${isPublicPlaylist ? 'text-white' : 'opacity-0'}`}>ON</span>
                    <span className={`text-[8px] font-black ${!isPublicPlaylist ? 'text-white' : 'opacity-0'}`}>OFF</span>
                  </div>
                </button>
              </div>

              <div className="p-4 bg-cyan-600/5 border border-cyan-500/10 rounded-2xl">
                <p className="text-xs text-slate-400 leading-relaxed italic">
                  This playlist will be architected into your TIDAL library.
                </p>
              </div>
            </div>

            <button 
              onClick={handleSyncToTidal}
              disabled={isSyncing}
              className="w-full py-5 bg-cyan-600 hover:bg-cyan-500 text-white font-black rounded-2xl shadow-xl flex items-center justify-center gap-3 text-lg transition-all active:scale-95 disabled:opacity-50"
            >
              {isSyncing ? <RefreshCcw className="animate-spin" size={20} /> : <CheckCircle2 size={20} />}
              {isSyncing ? 'Syncing...' : 'Confirm Sync'}
            </button>
          </div>
        </div>
      )}

      <div className="bg-[#020617] border border-slate-800/50 rounded-[60px] overflow-hidden shadow-2xl">
        <div className="p-12 border-b border-slate-800/50 bg-slate-900/10 flex flex-col xl:flex-row xl:items-center justify-between gap-10">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-cyan-600 rounded-[30px] flex items-center justify-center shadow-lg">
              <Sparkles className="text-white" size={40} />
            </div>
            <div>
              <h2 className="text-4xl font-black text-white">AI Studio</h2>
              <p className="text-slate-500">TIDAL Curation Engine</p>
            </div>
          </div>
          <div className="flex-1 max-w-2xl relative">
            <input 
              type="text" 
              placeholder="Describe your sound..." 
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              className="w-full bg-slate-950 border-2 border-slate-800 rounded-[32px] py-6 pl-8 pr-20 text-white focus:border-cyan-500 transition-all text-lg font-medium shadow-inner"
            />
            <button onClick={handleGenerate} disabled={isGenerating} className="absolute right-3 top-1/2 -translate-y-1/2 w-14 h-14 bg-cyan-600 rounded-[22px] flex items-center justify-center shadow-lg active:scale-95 transition-all">
              {isGenerating ? <RefreshCcw size={24} className="animate-spin text-white" /> : <ArrowRight size={24} className="text-white" />}
            </button>
          </div>
        </div>
        <div className="p-12 min-h-[600px]">
          {isGenerating ? (
            <div className="h-full flex flex-col items-center justify-center py-32 space-y-10 animate-pulse">
              <div className="w-32 h-32 rounded-full border-[6px] border-cyan-500/10 border-t-cyan-600 animate-spin" />
              <h3 className="text-3xl font-black text-white">Generating TIDAL Masters...</h3>
            </div>
          ) : generationResult ? (
            <div className="grid grid-cols-1 xl:grid-cols-5 gap-16 animate-in slide-in-from-bottom-10">
              <div className="xl:col-span-2 space-y-10">
                <div className="aspect-square bg-slate-900 rounded-[45px] overflow-hidden group relative border-4 border-slate-800/50 shadow-2xl">
                  {isGeneratingImage ? (
                    <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm flex flex-col items-center justify-center space-y-4 z-20">
                      <RefreshCcw className="text-cyan-500 animate-spin" size={48} />
                      <span className="text-xs font-black uppercase text-cyan-400 tracking-widest">Painting AI Art...</span>
                    </div>
                  ) : null}
                  <img src={generatedCover || `https://api.dicebear.com/7.x/identicon/svg?seed=${generationResult.title}`} className="w-full h-full object-cover transition-all duration-700" />
                  <div className="absolute bottom-10 left-10 right-10 z-10">
                    <h3 className="text-4xl font-black text-white leading-none drop-shadow-lg">{generationResult.title}</h3>
                  </div>
                </div>
                <div className="bg-slate-900/30 p-8 rounded-[40px] border border-slate-800/50">
                  <p className="text-slate-300 italic text-lg font-medium">"{generationResult.description}"</p>
                </div>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <button onClick={handleGenerateCover} disabled={isGeneratingImage || isSyncing} className="w-full py-5 bg-slate-800 border border-slate-700 hover:border-cyan-500 text-white font-black rounded-[28px] shadow-xl flex items-center justify-center gap-3 text-sm transition-all active:scale-95 disabled:opacity-50">
                      <ImageIcon size={20} className="text-cyan-500" /> AI Art
                    </button>
                    <input 
                      type="file" 
                      ref={coverInputRef} 
                      className="hidden" 
                      accept="image/*" 
                      onChange={(e) => handleFileUpload(e, 'cover')} 
                    />
                    <button 
                      disabled={isSyncing}
                      onClick={() => coverInputRef.current?.click()}
                      className="w-full py-5 bg-slate-800 border border-slate-700 hover:border-cyan-500 text-white font-black rounded-[28px] shadow-xl flex items-center justify-center gap-3 text-sm transition-all active:scale-95 disabled:opacity-50"
                    >
                      <Upload size={20} className="text-cyan-500" /> Upload
                    </button>
                  </div>
                  <button 
                    disabled={isSyncing || syncSuccess}
                    onClick={() => setShowSyncModal(true)}
                    className={`w-full py-6 font-black rounded-[28px] shadow-xl flex items-center justify-center gap-4 text-xl transition-all active:scale-95 disabled:opacity-50 ${
                      syncSuccess ? 'bg-green-600 text-white' : 'bg-cyan-600 hover:bg-cyan-500 text-white'
                    }`}
                  >
                    {isSyncing ? <RefreshCcw className="animate-spin" size={28} /> : syncSuccess ? <CheckCircle2 size={28} /> : <PlusCircle size={28} />}
                    {isSyncing ? 'Syncing to TIDAL...' : syncSuccess ? 'Synced Successfully!' : 'Sync to TIDAL'}
                  </button>
                  {syncSuccess && (
                    <p className="text-center text-green-500 text-xs font-bold animate-in fade-in slide-in-from-top-2">
                      Playlist added to your TIDAL library. Redirecting...
                    </p>
                  )}
                </div>
              </div>
              <div className="xl:col-span-3 space-y-8">
                {generationResult.tracks.map((track, i) => (
                  <div key={i} className="flex items-center gap-6 p-6 rounded-[30px] bg-slate-900/20 border border-slate-800/30 hover:border-cyan-500 transition-all group">
                    <span className="text-slate-700 font-black w-8 text-xl italic">{i + 1}</span>
                    <div className="flex-1">
                      <h5 className="font-black text-white text-lg group-hover:text-cyan-400 transition-colors">{track.title}</h5>
                      <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">{track.artist}</p>
                    </div>
                    <PlayCircle size={24} className="text-slate-600 group-hover:text-cyan-500 cursor-pointer" />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-[600px] flex flex-col items-center justify-center text-center space-y-10">
              <div className="w-32 h-32 bg-slate-900 rounded-[40px] flex items-center justify-center border-4 border-slate-800/50 shadow-2xl"><Zap size={56} className="text-slate-800" /></div>
              <h3 className="text-4xl font-black text-white tracking-tighter">Enter a prompt to begin.</h3>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // --- Master Rendering Control ---
  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-[200] bg-[#020617] flex items-center justify-center p-4 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-indigo-600/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-cyan-600/10 blur-[150px] rounded-full animate-pulse delay-700" />
        <div className="w-full max-w-lg relative z-10 text-center mb-8 animate-in fade-in slide-in-from-top-4 duration-1000">
          <div className="inline-flex p-5 bg-cyan-600 rounded-3xl shadow-[0_0_50px_rgba(8,145,178,0.3)] mb-6 ring-4 ring-cyan-500/20">
            <Music className="text-white" size={48} />
          </div>
          <h1 className="text-6xl font-black text-white tracking-tighter mb-4">StepZy</h1>
          <p className="text-slate-400 font-medium text-lg mb-8">Architect your musical journey.</p>
          <AuthWall onAuth={handleAuth} isLogin={isLogin} setIsLogin={setIsLogin} />
        </div>
      </div>
    );
  }

  if (!isTidalConnected) {
    return (
      <div className="fixed inset-0 z-[200] bg-[#020617] flex items-center justify-center p-4 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-indigo-600/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-cyan-600/10 blur-[150px] rounded-full animate-pulse delay-700" />
        <TidalLinkStep onLink={handleTidalLinked} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#020617]">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />
      <main className="flex-1 flex flex-col min-h-screen pb-24 lg:pb-0">
        <Navbar 
          user={user} 
          avatar={userAvatar} 
          tier={subscriptionTier}
          onLogout={handleLogout} 
          onOpenSettings={(section) => {
            setActiveTab('settings');
            if (section) setSettingsSection(section);
          }} 
        />
        <div className="flex-1 p-8 md:p-14">
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'studio' && renderStudio()}
          {activeTab === 'settings' && renderSettings()}
          {(['library', 'stats'].includes(activeTab)) && (
            <div className="h-full flex flex-col items-center justify-center text-slate-600 space-y-8 animate-in fade-in">
              <div className="p-10 bg-slate-900/40 rounded-[40px] border border-slate-800/50 flex flex-col items-center">
                <Music size={80} className="opacity-10 mb-6" />
                <h3 className="text-2xl font-black text-white uppercase tracking-widest">Architecting Section</h3>
                <button onClick={() => setActiveTab('dashboard')} className="mt-8 px-10 py-4 bg-cyan-600/10 text-cyan-400 font-black rounded-2xl border border-cyan-500/20 transition-all">Back to Base</button>
              </div>
            </div>
          )}
        </div>
      </main>

      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-slate-950/90 backdrop-blur-2xl border-t border-slate-800/50 flex items-center justify-around py-5 z-50">
        <button onClick={() => setActiveTab('dashboard')} className={`flex flex-col items-center gap-1 ${activeTab === 'dashboard' ? 'text-cyan-500' : 'text-slate-600'}`}>
          <LayoutGrid size={24} /> <span className="text-[9px] font-black uppercase mt-1">Base</span>
        </button>
        <button onClick={() => setActiveTab('studio')} className={`flex flex-col items-center gap-1 ${activeTab === 'studio' ? 'text-cyan-500' : 'text-slate-600'}`}>
          <Sparkles size={24} /> <span className="text-[9px] font-black uppercase mt-1">Studio</span>
        </button>
        <button onClick={() => setActiveTab('settings')} className={`flex flex-col items-center gap-1 ${activeTab === 'settings' ? 'text-cyan-500' : 'text-slate-600'}`}>
          <SettingsIcon size={24} /> <span className="text-[9px] font-black uppercase mt-1">Core</span>
        </button>
      </nav>
    </div>
  );
}
