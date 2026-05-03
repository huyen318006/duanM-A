import { Search, Filter, ArrowUpRight, TrendingUp, MapPin, Building2, Calendar, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Deal } from '../types';
import Footer from '../components/common/Footer';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const MOCK_DEALS: Deal[] = [
  {
    id: '1',
    title: 'Nền tảng Fintech hàng đầu lĩnh vực thanh toán',
    industry: 'Financial Technology',
    location: 'TP. Hồ Chí Minh',
    dealType: 'equity_sale',
    status: 'published',
    valuation: 45000000,
    equityOffered: 20,
    financials: {
      revenue: 12500000,
      ebitda: 2800000,
      netProfit: 1200000,
      growthRate: 42
    },
    description: 'Doanh nghiệp Fintech phát triển mạnh mẽ với hơn 2 triệu người dùng hoạt động hàng tháng...',
    highlights: ['Top 3 ví điện tử mới nổi', 'Sở hữu giấy phép trung gian thanh toán', 'Đối tác chiến lược của 5 ngân hàng'],
    investorCount: 15,
    publishedAt: '2024-03-20',
    teaserImage: 'https://images.unsplash.com/photo-1551288049-bb8c803erfb6?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'Chuỗi Logistics thông minh khu vực phía Bắc',
    industry: 'Logistics / Supply Chain',
    location: 'Hải Phòng',
    dealType: 'full_sale',
    status: 'published',
    valuation: 15000000,
    financials: {
      revenue: 8000000,
      ebitda: 1500000,
      netProfit: 800000,
      growthRate: 15
    },
    description: 'Hệ thống kho bãi hiện đại và đội xe tải hơn 100 chiếc, ứng dụng công nghệ quản lý AI...',
    highlights: ['Vị trí đắc địa gần cảng Hải Phòng', 'Hợp đồng dài hạn với các tập đoàn đa quốc gia'],
    investorCount: 8,
    publishedAt: '2024-03-15',
  },
  {
    id: '3',
    title: 'Gọi vốn vòng Series A - Chuỗi F&B Healthy',
    industry: 'Food & Beverage',
    location: 'Đà Nẵng',
    dealType: 'capital_raising',
    status: 'published',
    valuation: 5000000,
    equityOffered: 15,
    financials: {
      revenue: 2000000,
      ebitda: 400000,
      netProfit: 150000,
      growthRate: 60
    },
    description: 'Chuỗi nhà hàng tập trung vào thực phẩm sạch, đang mở rộng nhanh chóng tại thị trường miền Trung...',
    highlights: ['Mô hình kinh doanh tối ưu', 'Tỷ lệ khách hàng quay lại 70%'],
    investorCount: 22,
    publishedAt: '2024-03-22',
  }
];

export default function DealListing() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả ngành');

  const filteredDeals = MOCK_DEALS.filter(deal => {
    const matchesSearch = deal.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          deal.industry.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Tất cả ngành' || deal.industry.includes(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Sleek Header Section */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between mb-12">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-800 lg:text-5xl">Deal Marketplace</h1>
            <p className="mt-4 text-lg font-medium text-slate-500">Curated institutional-grade M&A opportunities.</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative flex-1 sm:w-80">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Industry, valuation, keyword..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-white pl-12 pr-6 py-4 text-sm font-semibold focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/5 transition-all shadow-sm"
              />
            </div>
            <button className="inline-flex h-[58px] items-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 text-sm font-extrabold text-slate-700 shadow-sm transition-all hover:bg-slate-50">
              <Filter className="h-5 w-5" />
              Advanced Filters
            </button>
          </div>
        </div>

        {/* Filters Quick Bar */}
        <div className="flex flex-wrap gap-3 mb-10">
          {['Tất cả ngành', 'Financial Technology', 'Logistics', 'Food & Beverage', 'Healthcare'].map((cat) => (
            <button 
              key={cat} 
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "rounded-xl px-6 py-3 text-xs font-extrabold transition-all border tracking-wider uppercase leading-none",
                selectedCategory === cat 
                  ? "bg-slate-900 text-white border-slate-900 shadow-xl shadow-slate-900/10" 
                  : "bg-white text-slate-500 border-slate-200 hover:border-blue-300 hover:text-blue-600"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Deals Grid */}
        <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredDeals.length > 0 ? filteredDeals.map((deal) => (
              <motion.div 
                key={deal.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -8 }}
                className="group flex flex-col overflow-hidden rounded-[40px] border border-slate-200 bg-white p-2 shadow-sm transition-all hover:border-blue-300 hover:shadow-2xl hover:shadow-slate-200/50"
              >
                <div className="relative h-56 w-full rounded-[32px] overflow-hidden bg-slate-100">
                  {deal.teaserImage ? (
                    <img src={deal.teaserImage} alt={deal.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-300">
                      <Building2 className="h-16 w-16" />
                    </div>
                  )}
                  <div className="absolute top-5 left-5">
                    <span className="rounded-full bg-white/90 backdrop-blur-md px-4 py-1.5 text-[10px] font-extrabold uppercase text-slate-700 shadow-sm tracking-widest border border-white/50">
                      Project Verified
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 pt-8 px-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-600 font-sans">{deal.industry}</span>
                    <div className="flex items-center gap-1.5 text-[10px] font-extrabold text-slate-400">
                      <MapPin className="h-3 w-3" />
                      {deal.location}
                    </div>
                  </div>

                  <h3 className="text-xl font-extrabold leading-tight text-slate-800 group-hover:text-blue-600 transition-colors uppercase tracking-tight line-clamp-1">{deal.title}</h3>
                  <p className="mt-4 text-sm font-medium leading-relaxed text-slate-500 line-clamp-2">Institutional-grade opportunity with validated EBITDA and expansion potential in the Southeast Asian market.</p>

                  <div className="mt-10 grid grid-cols-2 gap-8 border-t border-slate-50 pt-8">
                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 leading-none mb-3">Asking Price</p>
                      <p className="text-xl font-black text-slate-900 tracking-tighter">${(deal.valuation / 1000000).toFixed(1)}M</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 leading-none mb-3">EBITDA</p>
                      <p className="text-xl font-black text-blue-600 tracking-tighter">${(deal.financials.ebitda / 1000000).toFixed(1)}M</p>
                    </div>
                  </div>

                  <div className="mt-10 flex items-center justify-between border-t border-slate-50 pt-8 pb-3">
                    <div className="flex -space-x-3">
                       {[1,2,3].map(i => (
                         <div key={i} className="h-9 w-9 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400">HUB</div>
                       ))}
                       <div className="h-9 flex items-center px-4 rounded-full bg-green-50 text-[10px] font-extrabold text-green-600 ml-3">98% Match</div>
                    </div>
                    <Link 
                      to={`/deals/${deal.id}`} 
                      className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-xl transition-all hover:bg-blue-600 active:scale-90"
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-20 text-center"
              >
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-slate-300">
                  <Search className="h-10 w-10" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-slate-900">Không tìm thấy deal nào</h3>
                <p className="mt-2 text-slate-500">Vui lòng thử lại với từ khóa hoặc bộ lọc khác.</p>
                <button 
                  onClick={() => { setSearchTerm(''); setSelectedCategory('Tất cả ngành'); }}
                  className="mt-8 text-sm font-bold text-blue-600 hover:underline underline-offset-4"
                >
                  Xóa bộ lọc
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <Footer />
    </div>
  );
}
