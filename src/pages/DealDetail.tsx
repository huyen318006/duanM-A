import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Building2, MapPin, Calendar, ShieldCheck, ArrowLeft, 
  Download, Lock, TrendingUp, Users, DollarSign, FileText, 
  CheckCircle, MessageSquare, ChevronRight
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import Footer from '../components/common/Footer';

const FINANCIAL_DATA = [
  { year: '2021', revenue: 8.5, ebitda: 1.8 },
  { year: '2022', revenue: 10.2, ebitda: 2.2 },
  { year: '2023', revenue: 12.5, ebitda: 2.8 },
];

export default function DealDetail() {
  const { id } = useParams();

  // Mock deal - in production fetch from Firebase
  const deal = {
    title: 'Nền tảng Fintech hàng đầu lĩnh vực thanh toán',
    industry: 'Financial Technology',
    location: 'TP. Hồ Chí Minh',
    valuation: 45000000,
    equityOffered: 20,
    status: 'published',
    description: `Nền tảng Fintech hàng đầu tại Việt Nam tập trung vào các giải pháp thanh toán số cho doanh nghiệp vừa và nhỏ (SMEs). Với hơn 5 năm kinh nghiệm, công ty đã xây dựng được một hệ sinh thái thanh toán toàn diện, bao gồm ví điện tử, cổng thanh toán và giải pháp POS thông minh.
    
    Doanh nghiệp hiện đang có tốc độ tăng trưởng người dùng hàng năm trên 40% và đã bắt đầu có lợi nhuận từ năm thứ 3. Đây là cơ hội tuyệt vời cho các nhà đầu tư chiến lược muốn thâm nhập sâu vào thị trường tài chính số đang bùng nổ tại Đông Nam Á.`,
    highlights: [
      'Top 3 ví điện tử mới nổi cho phân khúc SME',
      'Sở hữu đầy đủ giấy phép trung gian thanh toán từ NHNN',
      'Đội ngũ kỹ thuật hơn 80 nhân sự chất lượng cao',
      'Cơ cấu cổ đông minh bạch, sạch sẽ'
    ],
    financials: {
      revenue: 12500000,
      ebitda: 2800000,
      growthRate: 42
    },
    metrics: [
      { label: 'Active Sellers', value: '150,000+' },
      { label: 'Monthly GMV', value: '$85M+' },
      { label: 'User Retention', value: '64%' },
      { label: 'Burn Rate', value: 'Low' },
    ]
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link to="/deals" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Quay lại danh sách
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600 uppercase tracking-wider">{deal.industry}</span>
                <span className="flex items-center gap-1.5 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5" />
                  {deal.location}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Calendar className="h-3.5 w-3.5" />
                  Đăng ngày 20/03/2024
                </span>
              </div>
              
              <h1 className="mt-6 text-3xl font-bold text-slate-900 lg:text-4xl">{deal.title}</h1>
              
              <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Định giá kỳ vọng</p>
                  <p className="text-xl font-bold text-blue-600">${(deal.valuation / 1000000).toFixed(1)}M</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Cổ phần chào bán</p>
                  <p className="text-xl font-bold text-slate-900">{deal.equityOffered}%</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Tăng trưởng</p>
                  <p className="flex items-center gap-1 text-xl font-bold text-green-600">
                    <TrendingUp className="h-5 w-5" />
                    {deal.financials.growthRate}%
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Xác thực KYC</p>
                  <div className="flex items-center gap-1.5 py-1">
                    <ShieldCheck className="h-5 w-5 text-green-600" />
                    <span className="text-sm font-bold text-green-700">Level 3</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Financial Overview */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
            >
              <h3 className="text-xl font-bold text-slate-900">Biểu đồ Tài chính (LTM)</h3>
              <div className="mt-8 h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={FINANCIAL_DATA}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="year" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                    <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}M`} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" name="Doanh thu" />
                    <Area type="monotone" dataKey="ebitda" stroke="#10b981" strokeWidth={3} fillOpacity={0} name="EBITDA" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Description */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
            >
              <h3 className="text-xl font-bold text-slate-900">Chi tiết cơ hội</h3>
              <div className="mt-6 prose prose-slate max-w-none text-slate-600 leading-relaxed">
                {deal.description.split('\n').map((para, i) => (
                  <p key={i} className="mb-4 whitespace-pre-line">{para}</p>
                ))}
              </div>
              
              <div className="mt-10">
                <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400">Điểm mạnh cốt lõi</h4>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {deal.highlights.map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <CheckCircle className="h-5 w-5 flex-shrink-0 text-blue-600" />
                      <span className="text-sm font-medium text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Sidebar Actions */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="sticky top-24 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50"
            >
              <div className="rounded-2xl bg-blue-600 p-6 text-white text-center">
                <Lock className="mx-auto h-8 w-8 mb-4 opacity-80" />
                <h3 className="text-lg font-bold">Virtual Data Room</h3>
                <p className="mt-2 text-sm text-blue-100">Truy cập hồ sơ tài chính và pháp lý bảo mật dành riêng cho nhà đầu tư.</p>
                <Link to="/dataroom" className="mt-6 block w-full rounded-xl bg-white px-6 py-3 text-sm font-bold text-blue-600 transition-all hover:bg-blue-50 active:scale-95">
                  Truy cập ngay
                </Link>
              </div>

              <div className="mt-8 space-y-4">
                <Link to="/messages" className="flex w-full items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-4 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-all">
                  <div className="flex items-center gap-3">
                    <MessageSquare className="h-5 w-5 text-slate-400" />
                    Chat với Advisor
                  </div>
                  <ChevronRight className="h-4 w-4" />
                </Link>
                <button className="flex w-full items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-4 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-all">
                  <div className="flex items-center gap-3">
                    <Download className="h-5 w-5 text-slate-400" />
                    Tải Teaser (PDF)
                  </div>
                  <ArrowLeft className="h-4 w-4 rotate-180" />
                </button>
              </div>

              <div className="mt-8 border-t border-slate-100 pt-8">
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Hoạt động Deal</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-slate-400" />
                      <span className="text-sm text-slate-600">Nhà đầu tư quan tâm</span>
                    </div>
                    <span className="text-sm font-bold text-slate-900">15</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-slate-400" />
                      <span className="text-sm text-slate-600">NDA đã ký</span>
                    </div>
                    <span className="text-sm font-bold text-slate-900">6</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-slate-400" />
                      <span className="text-sm text-slate-600">Đề nghị nhận được</span>
                    </div>
                    <span className="text-sm font-bold text-slate-900">3</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-blue-50 bg-blue-50/50 p-4">
                <p className="text-xs leading-relaxed text-slate-500">
                  <span className="font-bold text-blue-600">Lời khuyên của Hub:</span> Doanh nghiệp này có chỉ số giữ chân người dùng (Retention) xuất sắc, cho thấy mô hình kinh doanh bền vững.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
