
import React from 'react';
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  ShieldAlert, 
  History, 
  Search,
  CheckCircle,
  XCircle,
  Edit
} from 'lucide-react';
import { AdminStats } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

interface AdminPanelProps {
  t: any;
  stats: AdminStats;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ t, stats }) => {
  const chartData = [
    { name: 'Mon', profit: 400 },
    { name: 'Tue', profit: 700 },
    { name: 'Wed', profit: 1100 },
    { name: 'Thu', profit: 900 },
    { name: 'Fri', profit: 1500 },
    { name: 'Sat', profit: 2200 },
    { name: 'Sun', profit: 1800 },
  ];

  const StatCard = ({ icon: Icon, color: colorClass, label, value }: any) => (
    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium mb-1">{label}</p>
          <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
        </div>
        <div className={`p-3 rounded-2xl ${colorClass}`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={TrendingUp} color="bg-indigo-100 text-indigo-600" label={t.totalCommission} value={`৳${stats.totalCommission}`} />
        <StatCard icon={DollarSign} color="bg-green-100 text-green-600" label={t.netProfit} value={`৳${stats.netProfit}`} />
        <StatCard icon={XCircle} color="bg-red-100 text-red-600" label={t.bonusesPaid} value={`৳${stats.totalBonusesPaid}`} />
        <StatCard icon={Users} color="bg-blue-100 text-blue-600" label="Active Players" value={stats.activeUsers} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profit Analytics */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-gray-900">Profit Analytics</h4>
            <select className="bg-gray-50 border-none text-sm font-bold rounded-lg px-3 py-1 outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <Tooltip />
                <Bar dataKey="profit" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Configuration */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
          <h4 className="font-bold text-gray-900">{t.editNumbers}</h4>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase mb-1 block">{t.bKashNumber}</label>
              <div className="flex gap-2">
                <input type="text" defaultValue={stats.bkashNumber} className="flex-1 bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
                <button className="p-2 bg-indigo-50 text-indigo-600 rounded-xl"><Edit size={16} /></button>
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase mb-1 block">{t.nagadNumber}</label>
              <div className="flex gap-2">
                <input type="text" defaultValue={stats.nagadNumber} className="flex-1 bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
                <button className="p-2 bg-indigo-50 text-indigo-600 rounded-xl"><Edit size={16} /></button>
              </div>
            </div>
            <button className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl shadow-lg mt-2">
              Save Configuration
            </button>
          </div>
        </div>
      </div>

      {/* User Management */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex items-center justify-between">
          <h4 className="font-bold text-gray-900">{t.userManagement}</h4>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input type="text" placeholder="Search Phone/ID" className="pl-10 pr-4 py-2 bg-gray-50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 text-[10px] text-gray-400 uppercase font-bold text-left">
              <tr>
                <th className="px-6 py-4">User Details</th>
                <th className="px-6 py-4">Wallet</th>
                <th className="px-6 py-4">Performance</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              {[
                { id: '1', phone: '01712345678', user: 'Shakil_42', cash: 1250, bonus: 450, wins: 142, loss: 20, status: 'active' },
                { id: '2', phone: '01898765432', user: 'LudoKing', cash: 85, bonus: 12, wins: 5, loss: 12, status: 'banned' }
              ].map(user => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-bold text-gray-900">{user.user}</p>
                    <p className="text-xs text-gray-500">{user.phone}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-bold text-green-600">৳{user.cash}</p>
                    <p className="text-xs text-amber-500">৳{user.bonus} (Bonus)</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs"><span className="font-bold text-indigo-600">{user.wins}</span> Wins / <span className="font-bold text-red-400">{user.loss}</span> Loss</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${user.status === 'active' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className={`p-2 rounded-xl text-sm font-bold ${user.status === 'active' ? 'text-red-500 bg-red-50 hover:bg-red-100' : 'text-green-500 bg-green-50 hover:bg-green-100'}`}>
                      {user.status === 'active' ? t.ban : t.unban}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
