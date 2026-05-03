import { motion } from 'framer-motion';
import { 
  LayoutDashboard, Briefcase, Heart, MessageSquare, 
  Settings, Bell, Search, ArrowUpRight, TrendingUp, 
  Users, DollarSign, Clock, ShieldCheck, ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const CHART_DATA = [
  { name: 'Th 1', value: 400 },
  { name: 'Th 2', value: 300 },
  { name: 'Th 3', value: 600 },
  { name: 'Th 4', value: 800 },
  { name: 'Th 5', value: 500 },
  { name: 'Th 6', value: 900 },
];

const RECENT_ACTIVITY = [
  { id: 1, type: 'interest', deal: 'Fintech Payments Platform', buyer: 'Private Equity Group A', time: '2 giờ trước' },
  { id: 2, type: 'nda', deal: 'Logistics Network', status: 'Pending signature', time: '5 giờ trước' },
  { id: 3, type: 'offer', deal: 'Retail Chain Expansion', value: '$2.5M', time: '1 ngày trước' },
];

export default function Dashboard() {
  const role = 'seller'; 

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Sleek Sidebar Navigation */}
      <aside className="flex w-64 flex-col bg-slate-900 text-slate-300 hidden lg:flex sticky top-0 h-screen">
        <div className="flex h-20 items-center gap-3 px-6 text-white border-b border-white/5">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-blue-600 font-bold tracking-tighter shadow-lg shadow-blue-500/20">M&A</div>
          <span className="text-lg font-bold tracking-tight">DealFlow Pro</span>
        </div>
        <nav className="mt-6 flex-1 space-y-1 px-4">
          {[
            { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard', active: true },
            { name: 'Marketplace', icon: Search, href: '/deals' },
            { name: 'My Portfolio', icon: Briefcase, href: '/dashboard/deals' },
            { name: 'Messages', icon: MessageSquare, href: '/messages', count: 3 },
            { name: 'Verification', icon: ShieldCheck, href: '/kyc' },
            { name: 'Settings', icon: Settings, href: '/dashboard/settings' },
          ].map((item) => (
            <Link 
              key={item.name} 
              to={item.href}
              className={cn(
                "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold transition-all group",
                item.active 
                  ? "bg-blue-600/10 text-blue-400" 
                  : "hover:bg-slate-800 hover:text-white"
              )}
            >
              <div className="flex items-center gap-3">
                <item.icon className={cn("h-5 w-5", item.active ? "text-blue-400" : "text-slate-500 group-hover:text-slate-300")} />
                {item.name}
              </div>
              {item.count && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                  {item.count}
                </span>
              )}
            </Link>
          ))}
        </nav>
        <div className="p-6">
          <div className="rounded-xl bg-slate-800 p-4 text-xs">
            <div className="flex items-center gap-2 text-green-400 font-bold uppercase tracking-wider">
              <div className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.5)]"></div>
              KYC Verified
            </div>
            <p className="mt-1.5 opacity-70 font-medium">Buyer Tier: <span className="text-white">Platinum</span></p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex flex-1 flex-col overflow-hidden">
        {/* Sleek Header */}
        <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8 shrink-0">
          <div>
            <h1 className="text-xl font-extrabold text-slate-800 tracking-tight">Project Dashboard</h1>
            <p className="text-xs font-semibold text-slate-400">Activity summary for your account.</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search deals, partners..." 
                className="w-64 rounded-full border border-slate-200 bg-slate-50 px-10 py-1.5 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/10 transition-all"
              />
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-slate-900 leading-none">Huyen Ng.</p>
                <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-1">Admin Access</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-slate-100 border-2 border-white shadow-sm ring-1 ring-slate-100 flex items-center justify-center text-slate-400">
                <Users className="h-5 w-5" />
              </div>
            </div>
          </div>
        </header>

        {/* Content View */}
        <div className="flex-1 overflow-y-auto p-8 pt-10">
          {/* Global Summary Stats */}
          <div className="mb-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'In Negotiation', value: '$420.5M', delta: '+12%', color: 'blue' },
              { label: 'Active Offers', value: '12', delta: '4 pending', color: 'slate' },
              { label: 'Market Match Rate', value: '92%', delta: 'AI accuracy', color: 'green' },
              { label: 'New Deals', value: '08', delta: 'Since yesterday', color: 'blue-accent' },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className={cn(
                  "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:shadow-md",
                  stat.color === 'blue-accent' && "border-blue-100 bg-blue-50"
                )}
              >
                <p className={cn(
                  "text-[10px] font-extrabold uppercase tracking-widest",
                  stat.color === 'blue-accent' ? "text-blue-800" : "text-slate-400"
                )}>{stat.label}</p>
                <p className={cn(
                  "mt-2 text-2xl font-extrabold",
                  stat.color === 'green' ? "text-green-600" : "text-slate-900",
                  stat.color === 'blue-accent' && "text-blue-900"
                )}>{stat.value}</p>
                <p className={cn(
                  "mt-1 text-[10px] font-bold",
                  stat.color === 'blue' ? "text-blue-600" : "text-slate-500",
                  stat.color === 'blue-accent' && "text-blue-700"
                )}>{stat.delta}</p>
              </motion.div>
            ))}
          </div>

            {/* Performance Chart */}
            <section className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Hiệu suất tìm kiếm</h3>
                  <p className="text-xs text-slate-400 font-medium">Lượt tiếp cận các deal của bạn trong 6 tháng qua.</p>
                </div>
                <select className="text-xs font-bold text-slate-500 border-none bg-slate-50 rounded-lg px-2 py-1 outline-none">
                  <option>6 tháng qua</option>
                  <option>1 năm qua</option>
                </select>
              </div>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={CHART_DATA}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563eb" stopOpacity={0.15}/>
                        <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" fontSize={10} tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontWeight: 700 }} />
                    <YAxis fontSize={10} tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontWeight: 700 }} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '12px' }} 
                      itemStyle={{ fontWeight: 800, fontSize: '12px' }}
                    />
                    <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorValue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </section>

            <div className="grid gap-10 lg:grid-cols-3">
              {/* Active Deals List */}
              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-extrabold text-slate-800 tracking-tight">Focus Projects</h3>
                  <Link to="/dashboard/deals" className="text-xs font-bold text-blue-600 hover:opacity-70 transition-opacity">Browse All</Link>
                </div>
                
                {[1, 2].map((i) => (
                  <div key={i} className="group relative rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:border-blue-300 hover:shadow-xl hover:shadow-slate-200/40">
                    <div className="flex items-start justify-between">
                      <div className="flex gap-5">
                        <div className="h-14 w-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                          <Briefcase className="h-7 w-7" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                             <span className="rounded-full bg-slate-100 px-3 py-0.5 text-[9px] font-extrabold uppercase text-slate-500 tracking-wider">Logistics • HQ</span>
                             <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>
                          </div>
                          <h4 className="mt-2 text-lg font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">Project Smart Logistics {i === 1 ? 'North' : 'Central'}</h4>
                          <p className="mt-1 text-xs text-slate-400 font-bold uppercase tracking-tight">Ref: DL-{i}245 • Updated 2h ago</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Est. Valuation</p>
                        <p className="text-lg font-extrabold text-blue-600">$12.5M</p>
                      </div>
                    </div>
                    
                    <div className="mt-8 flex items-center justify-between border-t border-slate-50 pt-6">
                      <div className="flex gap-10">
                        <div className="text-center">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Engagement</p>
                          <p className="text-sm font-extrabold text-slate-800">1,240 <span className="text-[10px] text-green-500 ml-1">↑8%</span></p>
                        </div>
                        <div className="text-center border-l border-slate-100 pl-10">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">NDA Vault</p>
                          <p className="text-sm font-extrabold text-slate-800">42</p>
                        </div>
                        <div className="text-center border-l border-slate-100 pl-10">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">LOIs Received</p>
                          <p className="text-sm font-extrabold text-blue-600">{i === 1 ? '03' : '01'}</p>
                        </div>
                      </div>
                      <Link to={`/deals/${i}`} className="inline-flex h-10 items-center justify-center rounded-xl bg-slate-900 px-5 text-xs font-bold text-white transition-all hover:bg-slate-800 hover:translate-x-1">
                        Review Deal
                        <ChevronRight className="ml-1.5 h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              {/* Sidebar: Activity & AI */}
              <div className="space-y-8">
                <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                  <h3 className="text-sm font-extrabold text-slate-400 uppercase tracking-[0.15em] mb-8">Strategic Activities</h3>
                  <div className="space-y-8">
                    {RECENT_ACTIVITY.map((activity) => (
                      <div key={activity.id} className="relative flex gap-4">
                        <div className="flex-shrink-0 mt-1">
                           <div className="h-2 w-2 rounded-full bg-blue-600 ring-4 ring-blue-50"></div>
                        </div>
                        <div>
                          <p className="text-xs font-extrabold text-slate-900 leading-snug">{activity.deal}</p>
                          <p className="mt-1.5 text-xs text-slate-500 font-medium leading-relaxed">
                            {activity.type === 'interest' ? `New inquiry from ${activity.buyer}` : 
                             activity.type === 'nda' ? `NDA Status: ${activity.status}` : 
                             `Transfer offer received: ${activity.value}`}
                          </p>
                          <span className="mt-3 block text-[9px] font-extrabold text-slate-300 uppercase tracking-[0.15em]">{activity.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="rounded-3xl bg-slate-900 p-8 text-white shadow-2xl relative overflow-hidden group">
                  <div className="absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-blue-600/10 blur-3xl"></div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-500/20">
                      <TrendingUp className="h-5 w-5" />
                    </div>
                    <h3 className="font-extrabold tracking-tight">AI Strategic Alpha</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-400 font-medium italic">
                    "Sector <span className="text-white font-bold">Logistics</span> is seeing a 25% surge in institutional buyer search volume. Recommend updating your EBITDA forecasts to capture maximum premium."
                  </p>
                  <button className="mt-8 w-full rounded-xl bg-white/5 py-4 text-xs font-bold text-white transition-all hover:bg-white/10 border border-white/10 active:scale-95 leading-none">
                    Generate Sector Report
                  </button>
                </section>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
}
