
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  Trophy, 
  Wallet, 
  Users, 
  Settings, 
  LayoutDashboard, 
  Bell, 
  LogOut, 
  Phone, 
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  History,
  Languages,
  DollarSign
} from 'lucide-react';
import { User, AdminStats, Transaction, Match, UserLevel, Language } from './types';
import { translations } from './translations';
import LudoBoard from './components/LudoBoard';
import AdminPanel from './components/AdminPanel';
import WalletView from './components/WalletView';
import ReferralView from './components/ReferralView';

// Mock Constants
const ADMIN_PHONE = "01577378394";
const ADMIN_PASS = "AnAmFJAaj@1";

const App: React.FC = () => {
  const [view, setView] = useState<'login' | 'dashboard' | 'game' | 'wallet' | 'refer' | 'admin' | 'settings'>('login');
  const [language, setLanguage] = useState<Language>('en');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [matchConfig, setMatchConfig] = useState<{mode: '2P'|'4P', fee: number} | null>(null);

  const t = translations[language];

  // Mock User Data
  const [users, setUsers] = useState<User[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [adminStats, setAdminStats] = useState<AdminStats>({
    totalCommission: 12500,
    totalBonusesPaid: 4500,
    netProfit: 8000,
    activeUsers: 42,
    bkashNumber: "017XXXXXXXX",
    nagadNumber: "019XXXXXXXX"
  });

  const login = (phone: string, pin: string) => {
    if (phone === ADMIN_PHONE && pin === ADMIN_PASS) {
      setIsAdmin(true);
      setView('admin');
      return;
    }

    // Mock User Login
    const mockUser: User = {
      id: 'usr_1',
      phone,
      username: 'GamerX',
      cashBalance: 250,
      bonusBalance: 45,
      referralId: 'REF' + phone.slice(-4),
      totalReferred: 3,
      referralEarnings: 45,
      matchesPlayed: 12,
      wins: 8,
      losses: 4,
      status: 'active',
      level: UserLevel.GOLDEN
    };
    setCurrentUser(mockUser);
    setView('dashboard');
  };

  const handleStartMatch = (mode: '2P' | '4P', fee: number) => {
    if (!currentUser) return;
    const totalFee = fee;
    
    // Check balance
    if (currentUser.cashBalance + currentUser.bonusBalance < totalFee) {
      alert("Insufficient Balance!");
      return;
    }

    // Deduct fee (Bonus first)
    const bonusToUse = Math.min(currentUser.bonusBalance, totalFee);
    const cashToUse = totalFee - bonusToUse;

    setCurrentUser({
      ...currentUser,
      bonusBalance: currentUser.bonusBalance - bonusToUse,
      cashBalance: currentUser.cashBalance - cashToUse
    });

    setMatchConfig({ mode, fee });
    setView('game');
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'bn' : 'en');
  };

  // UI Components
  const SidebarItem = ({ icon: Icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) => (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${active ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-indigo-50 hover:text-indigo-600'}`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  if (view === 'login') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center p-4">
        <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8 space-y-8">
          <div className="text-center space-y-2">
            <div className="bg-indigo-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Trophy size={32} className="text-indigo-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Ludo WinCash</h1>
            <p className="text-gray-500">Play Ludo, Earn Real Cash</p>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                id="login-phone"
                type="tel" 
                placeholder="Phone Number" 
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
              />
            </div>
            <div className="relative">
              <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                id="login-pin"
                type="password" 
                placeholder="PIN" 
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
              />
            </div>
            <button 
              onClick={() => {
                const phone = (document.getElementById('login-phone') as HTMLInputElement).value;
                const pin = (document.getElementById('login-pin') as HTMLInputElement).value;
                login(phone, pin);
              }}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-lg transition-all transform active:scale-95 flex items-center justify-center gap-2"
            >
              {t.login} <ArrowRight size={18} />
            </button>
          </div>

          <div className="text-center pt-4">
            <button className="text-indigo-600 font-semibold hover:underline">{t.register}</button>
          </div>
          
          <div className="flex justify-center pt-2">
            <button onClick={toggleLanguage} className="text-xs bg-gray-100 px-3 py-1 rounded-full text-gray-600 flex items-center gap-1">
              <Languages size={14} /> {language === 'en' ? 'বাংলা' : 'English'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex w-64 flex-col bg-white border-r border-gray-200 p-6 space-y-2">
        <div className="flex items-center gap-3 px-2 mb-8">
          <Trophy className="text-indigo-600" size={28} />
          <span className="text-xl font-bold text-gray-900">WinCash</span>
        </div>
        
        {isAdmin ? (
          <SidebarItem icon={LayoutDashboard} label={t.admin} active={view === 'admin'} onClick={() => setView('admin')} />
        ) : (
          <>
            <SidebarItem icon={LayoutDashboard} label={t.dashboard} active={view === 'dashboard'} onClick={() => setView('dashboard')} />
            <SidebarItem icon={Wallet} label={t.wallet} active={view === 'wallet'} onClick={() => setView('wallet')} />
            <SidebarItem icon={Users} label={t.referAndEarn} active={view === 'refer'} onClick={() => setView('refer')} />
          </>
        )}
        <SidebarItem icon={Settings} label={t.settings} active={view === 'settings'} onClick={() => setView('settings')} />
        <div className="pt-10">
          <button onClick={() => setView('login')} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all">
            <LogOut size={20} />
            <span className="font-medium">{t.logout}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-24 md:pb-8">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="md:hidden flex items-center gap-2">
            <Trophy className="text-indigo-600" size={24} />
            <span className="text-lg font-bold">WinCash</span>
          </div>
          <h2 className="hidden md:block text-xl font-bold text-gray-800">{t[view] || t.dashboard}</h2>
          
          <div className="flex items-center gap-4">
            {!isAdmin && currentUser && (
              <div className="bg-indigo-50 px-4 py-1.5 rounded-full flex items-center gap-3">
                <div className="flex flex-col">
                  <span className="text-[10px] text-indigo-400 font-bold uppercase leading-none">{t.cashBalance}</span>
                  <span className="font-bold text-indigo-700 leading-none">৳{currentUser.cashBalance}</span>
                </div>
                <div className="w-px h-6 bg-indigo-200"></div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-amber-500 font-bold uppercase leading-none">{t.bonusBalance}</span>
                  <span className="font-bold text-amber-600 leading-none">৳{currentUser.bonusBalance}</span>
                </div>
              </div>
            )}
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full">
              <Bell size={20} />
            </button>
          </div>
        </header>

        {/* Dynamic Views */}
        <div className="p-6">
          {view === 'dashboard' && currentUser && (
            <div className="max-w-4xl mx-auto space-y-6">
              {/* User Level Card */}
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-6 text-white shadow-xl flex items-center justify-between">
                <div>
                  <p className="text-indigo-100 font-medium mb-1">{t.welcomeBack}, {currentUser.username}!</p>
                  <h3 className="text-3xl font-bold">{t.level}: {currentUser.level}</h3>
                  <div className="flex items-center gap-4 mt-4">
                    <div className="flex flex-col">
                      <span className="text-xs text-indigo-200 uppercase font-bold">{t.wins}</span>
                      <span className="text-xl font-bold">{currentUser.wins}</span>
                    </div>
                    <div className="flex flex-col border-l border-indigo-400 pl-4">
                      <span className="text-xs text-indigo-200 uppercase font-bold">{t.winRate}</span>
                      <span className="text-xl font-bold">{Math.round((currentUser.wins / currentUser.matchesPlayed) * 100)}%</span>
                    </div>
                  </div>
                </div>
                <div className="hidden sm:block">
                  <div className="bg-white/20 p-4 rounded-full backdrop-blur-md">
                    <TrendingUp size={48} />
                  </div>
                </div>
              </div>

              {/* Game Mode Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <button 
                  onClick={() => handleStartMatch('2P', 50)}
                  className="group relative bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Users size={80} />
                  </div>
                  <div className="flex flex-col items-center gap-4">
                    <div className="bg-blue-100 p-4 rounded-2xl text-blue-600">
                      <Users size={32} />
                    </div>
                    <div className="text-center">
                      <h4 className="text-xl font-bold text-gray-900">2 Player Battle</h4>
                      <p className="text-gray-500 text-sm">Win ৳94 (Entry: ৳50)</p>
                    </div>
                    <div className="w-full bg-blue-600 text-white font-bold py-2 rounded-xl">Play Now</div>
                  </div>
                </button>

                <button 
                  onClick={() => handleStartMatch('4P', 50)}
                  className="group relative bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Trophy size={80} />
                  </div>
                  <div className="flex flex-col items-center gap-4">
                    <div className="bg-orange-100 p-4 rounded-2xl text-orange-600">
                      <Trophy size={32} />
                    </div>
                    <div className="text-center">
                      <h4 className="text-xl font-bold text-gray-900">4 Player Grand</h4>
                      <p className="text-gray-500 text-sm">Win ৳188 (Entry: ৳50)</p>
                    </div>
                    <div className="w-full bg-orange-600 text-white font-bold py-2 rounded-xl">Play Now</div>
                  </div>
                </button>
              </div>

              {/* Recent History */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold text-gray-900 flex items-center gap-2">
                    <History size={18} /> {t.history}
                  </h4>
                  <button className="text-sm text-indigo-600 font-semibold">View All</button>
                </div>
                <div className="space-y-3">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${i === 1 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                          <Trophy size={16} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-800">{i === 1 ? 'Won Battle' : 'Lost Battle'}</p>
                          <p className="text-xs text-gray-500">2 Player • ৳50 Entry</p>
                        </div>
                      </div>
                      <span className={`font-bold ${i === 1 ? 'text-green-600' : 'text-gray-400'}`}>
                        {i === 1 ? '+৳94' : '-৳50'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {view === 'admin' && <AdminPanel t={t} stats={adminStats} />}
          {view === 'wallet' && currentUser && <WalletView t={t} user={currentUser} stats={adminStats} />}
          {view === 'refer' && currentUser && <ReferralView t={t} user={currentUser} />}
          {view === 'game' && matchConfig && (
            <div className="max-w-xl mx-auto">
              <LudoBoard 
                mode={matchConfig.mode} 
                entryFee={matchConfig.fee}
                onEnd={() => setView('dashboard')}
                t={t}
              />
            </div>
          )}
          {view === 'settings' && (
            <div className="max-w-md mx-auto bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
              <h3 className="text-xl font-bold">{t.settings}</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Languages className="text-gray-400" />
                    <span className="font-medium">{t.language}</span>
                  </div>
                  <button 
                    onClick={toggleLanguage}
                    className="bg-indigo-600 text-white px-4 py-1.5 rounded-full text-sm font-bold"
                  >
                    {language === 'en' ? 'Switch to বাংলা' : 'Switch to English'}
                  </button>
                </div>
                <div className="border-t pt-4">
                  <p className="text-xs text-gray-400 uppercase font-bold mb-2">Sound & Effects</p>
                  <div className="flex items-center justify-between">
                    <span>Music</span>
                    <div className="w-10 h-5 bg-indigo-600 rounded-full relative">
                      <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Navigation */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 flex justify-between items-center z-50">
          <button onClick={() => setView('dashboard')} className={`flex flex-col items-center gap-1 ${view === 'dashboard' ? 'text-indigo-600' : 'text-gray-400'}`}>
            <LayoutDashboard size={20} />
            <span className="text-[10px] font-bold">{t.dashboard}</span>
          </button>
          <button onClick={() => setView('wallet')} className={`flex flex-col items-center gap-1 ${view === 'wallet' ? 'text-indigo-600' : 'text-gray-400'}`}>
            <Wallet size={20} />
            <span className="text-[10px] font-bold">{t.wallet}</span>
          </button>
          <button onClick={() => setView('refer')} className={`flex flex-col items-center gap-1 ${view === 'refer' ? 'text-indigo-600' : 'text-gray-400'}`}>
            <Users size={20} />
            <span className="text-[10px] font-bold">{t.referAndEarn}</span>
          </button>
          <button onClick={() => setView('settings')} className={`flex flex-col items-center gap-1 ${view === 'settings' ? 'text-indigo-600' : 'text-gray-400'}`}>
            <Settings size={20} />
            <span className="text-[10px] font-bold">{t.settings}</span>
          </button>
        </nav>
      </main>
    </div>
  );
};

export default App;
