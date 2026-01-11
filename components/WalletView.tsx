
import React, { useState } from 'react';
import { 
  ArrowDownCircle, 
  ArrowUpCircle, 
  CreditCard, 
  History, 
  AlertCircle,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { User, AdminStats } from '../types';

interface WalletViewProps {
  t: any;
  user: User;
  stats: AdminStats;
}

const WalletView: React.FC<WalletViewProps> = ({ t, user, stats }) => {
  const [tab, setTab] = useState<'add' | 'withdraw'>('add');
  const [amount, setAmount] = useState(100);
  const [method, setMethod] = useState<'bkash' | 'nagad'>('bkash');

  const bonusAmount = amount >= 1000 ? amount * 0.05 : amount >= 500 ? amount * 0.02 : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Wallet Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <ArrowDownCircle size={80} />
          </div>
          <p className="text-gray-400 font-bold text-xs uppercase mb-1">{t.cashBalance}</p>
          <h2 className="text-4xl font-bold text-gray-900">৳{user.cashBalance}</h2>
          <p className="text-xs text-green-600 font-medium mt-2">Available for withdrawal</p>
        </div>
        <div className="bg-amber-50 p-8 rounded-3xl border border-amber-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 text-amber-600">
            <ArrowUpCircle size={80} />
          </div>
          <p className="text-amber-500 font-bold text-xs uppercase mb-1">{t.bonusBalance}</p>
          <h2 className="text-4xl font-bold text-amber-600">৳{user.bonusBalance}</h2>
          <p className="text-xs text-amber-500 font-medium mt-2">Play-only balance</p>
        </div>
      </div>

      {/* Action Section */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex border-b border-gray-50">
          <button 
            onClick={() => setTab('add')}
            className={`flex-1 py-4 font-bold transition-all border-b-2 ${tab === 'add' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-400'}`}
          >
            {t.addMoney}
          </button>
          <button 
            onClick={() => setTab('withdraw')}
            className={`flex-1 py-4 font-bold transition-all border-b-2 ${tab === 'withdraw' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-400'}`}
          >
            {t.withdraw}
          </button>
        </div>

        <div className="p-8 space-y-8">
          {tab === 'add' ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">{t.amount}</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[100, 500, 1000].map(val => (
                      <button 
                        key={val}
                        onClick={() => setAmount(val)}
                        className={`py-3 rounded-xl font-bold border-2 transition-all ${amount === val ? 'bg-indigo-50 border-indigo-600 text-indigo-600' : 'bg-gray-50 border-transparent text-gray-600'}`}
                      >
                        ৳{val}
                      </button>
                    ))}
                  </div>
                  <input 
                    type="number" 
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="w-full mt-2 bg-gray-50 border-2 border-gray-100 rounded-xl px-4 py-3 font-bold text-xl outline-none focus:border-indigo-600 transition-all"
                    placeholder="Other Amount"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">Select Gateway</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => setMethod('bkash')}
                      className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${method === 'bkash' ? 'border-[#e2136e] bg-[#e2136e]/5' : 'border-gray-50 bg-gray-50'}`}
                    >
                      <div className="w-12 h-12 rounded-full bg-[#e2136e] flex items-center justify-center text-white font-black text-xl italic">b</div>
                      <span className="font-bold text-sm">bKash</span>
                    </button>
                    <button 
                      onClick={() => setMethod('nagad')}
                      className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${method === 'nagad' ? 'border-[#f6921e] bg-[#f6921e]/5' : 'border-gray-50 bg-gray-50'}`}
                    >
                      <div className="w-12 h-12 rounded-full bg-[#f6921e] flex items-center justify-center text-white font-black text-xl italic">n</div>
                      <span className="font-bold text-sm">Nagad</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-6 space-y-6">
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100">
                  <AlertCircle className="text-indigo-600 shrink-0" size={20} />
                  <div>
                    <p className="text-xs font-bold uppercase text-gray-400 mb-1">How to Pay</p>
                    <p className="text-sm text-gray-600 leading-relaxed">Send Money to: <span className="font-bold text-gray-900">{method === 'bkash' ? stats.bkashNumber : stats.nagadNumber}</span>. Enter TxID below.</p>
                  </div>
                </div>

                {bonusAmount > 0 && (
                  <div className="flex items-center justify-between p-4 bg-amber-50 rounded-xl border border-amber-100">
                    <span className="text-amber-700 font-bold">Extra Bonus!</span>
                    <span className="bg-amber-600 text-white px-3 py-1 rounded-full text-xs font-bold">+৳{bonusAmount}</span>
                  </div>
                )}

                <div className="space-y-3">
                  <input type="text" placeholder="Transaction ID (TxID)" className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-2xl shadow-lg transition-all transform active:scale-95">
                    {t.confirm} Deposit
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-md mx-auto space-y-6">
               <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 flex items-start gap-3">
                 <AlertCircle className="text-amber-600 shrink-0" />
                 <p className="text-xs text-amber-700">Minimum withdrawal ৳10. Only once per day allowed. Only cash balance can be withdrawn.</p>
               </div>
               <div className="space-y-4">
                 <div>
                   <label className="text-xs font-bold text-gray-400 uppercase block mb-1">Withdraw Amount</label>
                   <input type="number" placeholder="Enter Amount" className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 py-3 font-bold text-xl outline-none" />
                 </div>
                 <div>
                   <label className="text-xs font-bold text-gray-400 uppercase block mb-1">Receiver Account Number</label>
                   <input type="tel" placeholder="017XXXXXXXX" className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 py-3 font-bold outline-none" />
                 </div>
                 <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-2xl shadow-lg">
                   Request Withdrawal
                 </button>
               </div>
            </div>
          )}
        </div>
      </div>

      {/* Recent History */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex items-center justify-between">
          <h4 className="font-bold text-gray-900 flex items-center gap-2">
            <History size={18} /> {t.history}
          </h4>
        </div>
        <div className="divide-y divide-gray-50">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex items-center justify-between p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-2xl ${i === 1 ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                  {i === 1 ? <ArrowDownCircle /> : <Clock />}
                </div>
                <div>
                  <p className="font-bold text-gray-900">{i === 1 ? 'Deposit Completed' : 'Withdraw Pending'}</p>
                  <p className="text-xs text-gray-500">24 Oct, 2024 • via bKash</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-bold ${i === 1 ? 'text-green-600' : 'text-gray-900'}`}>{i === 1 ? '+৳500' : '৳200'}</p>
                {i === 1 && <p className="text-[10px] text-amber-500 font-bold uppercase">+৳10 Bonus</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WalletView;
