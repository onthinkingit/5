
import React from 'react';
import { 
  Users, 
  Gift, 
  Copy, 
  CheckCircle2, 
  TrendingUp,
  Share2
} from 'lucide-react';
import { User } from '../types';

interface ReferralViewProps {
  t: any;
  user: User;
}

const ReferralView: React.FC<ReferralViewProps> = ({ t, user }) => {
  const copyId = () => {
    navigator.clipboard.writeText(user.referralId);
    alert("Referral ID Copied!");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl shadow-indigo-200">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 text-center md:text-left space-y-4">
            <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1 rounded-full backdrop-blur-md">
              <Gift size={16} />
              <span className="text-sm font-bold uppercase tracking-wider">{t.referAndEarn}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black leading-tight">
              Earn ৳15 for <br />Every Friend!
            </h2>
            <p className="text-indigo-100 text-lg">{t.referText}</p>
            
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-2 flex items-center justify-between flex-1">
                <span className="px-4 font-mono font-bold text-xl tracking-widest">{user.referralId}</span>
                <button 
                  onClick={copyId}
                  className="bg-white text-indigo-600 px-6 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-50 transition-all"
                >
                  <Copy size={18} /> {t.copy}
                </button>
              </div>
              <button className="bg-amber-400 hover:bg-amber-500 text-amber-900 px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-amber-900/20 transition-all">
                <Share2 size={20} /> Share
              </button>
            </div>
          </div>
          <div className="hidden lg:block shrink-0">
             <div className="w-64 h-64 bg-indigo-500 rounded-3xl flex items-center justify-center relative rotate-3 shadow-inner">
                <Users size={120} className="text-white/20 absolute -top-4 -left-4" />
                <Gift size={120} className="text-white drop-shadow-2xl" />
             </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-gray-400 font-bold text-xs uppercase mb-1">{t.totalReferrals}</p>
            <h3 className="text-3xl font-bold text-gray-900">{user.totalReferred}</h3>
          </div>
          <div className="bg-indigo-50 p-4 rounded-2xl text-indigo-600">
            <Users size={32} />
          </div>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-gray-400 font-bold text-xs uppercase mb-1">{t.referralEarnings}</p>
            <h3 className="text-3xl font-bold text-green-600">৳{user.referralEarnings}</h3>
          </div>
          <div className="bg-green-50 p-4 rounded-2xl text-green-600">
            <TrendingUp size={32} />
          </div>
        </div>
      </div>

      {/* Referrals List */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50">
          <h4 className="font-bold text-gray-900">Recently Referred Users</h4>
        </div>
        <div className="divide-y divide-gray-50">
          {user.totalReferred > 0 ? (
            Array.from({length: user.totalReferred}).map((_, i) => (
              <div key={i} className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                    <Users size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">User_*******{i+1}</p>
                    <p className="text-xs text-gray-500">Joined 24 Oct, 2024</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle2 size={16} />
                  <span className="text-xs font-bold uppercase">Bonus Credited</span>
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 text-center space-y-4">
              <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
                <Users className="text-gray-300" size={32} />
              </div>
              <p className="text-gray-500 font-medium">No referrals yet. Start sharing to earn!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReferralView;
