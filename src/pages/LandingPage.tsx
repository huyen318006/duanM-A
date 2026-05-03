import { Navigation, Shield, BarChart3, Users, Briefcase, FileText, Globe, CheckCircle2, ChevronRight, Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../components/common/Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-24 lg:pt-52 lg:pb-40">
        <div className="absolute inset-x-0 top-0 -z-10 h-[1000px] w-full bg-[radial-gradient(100%_100%_at_top_right,_var(--tw-gradient-stops))] from-blue-50/50 via-white to-white opacity-40"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white/50 backdrop-blur-sm px-5 py-2 text-[11px] font-black uppercase tracking-[0.2em] text-blue-600 shadow-sm">
                <Shield className="h-4 w-4" />
                Institutional-Grade M&A Platform
              </div>
              <h1 className="mt-8 text-6xl font-black leading-[0.95] text-slate-900 lg:text-[92px] tracking-[-0.04em]">
                Strategic <span className="text-blue-600">Capital</span> Deployment.
              </h1>
              <p className="mt-10 text-lg leading-relaxed text-slate-500 lg:text-xl font-medium max-w-xl">
                The global benchmark for secure, digitized M&A. Connect with verified institutional investors and high-growth opportunities.
              </p>
              <div className="mt-12 flex flex-wrap gap-5">
                <Link to="/deals" className="inline-flex h-16 items-center justify-center rounded-[20px] bg-slate-900 px-10 text-sm font-bold text-white shadow-2xl shadow-slate-900/20 hover:bg-slate-800 transition-all hover:-translate-y-1 active:scale-95">
                  Browse Opportunities
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
                <Link to="/register" className="inline-flex h-16 items-center justify-center rounded-[20px] border border-slate-200 bg-white px-10 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all active:scale-95">
                  Join the Network
                </Link>
              </div>
              
              <div className="mt-16 flex items-center gap-10 opacity-40 hover:opacity-60 transition-opacity">
                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400">Trusted by leaders</span>
                <div className="flex items-center gap-8 grayscale">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Partner" className="h-5" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="Partner" className="h-5" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/0/01/LinkedIn_Logo.svg" alt="Partner" className="h-5" />
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative z-10 overflow-hidden rounded-[48px] border border-slate-200 bg-white p-10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.12)]">
                <div className="flex items-center justify-between border-b border-slate-50 pb-8">
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                       <Briefcase className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-slate-900 tracking-tight">Project Aurora Global</h3>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Series C Opportunity • Singapore</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 rounded-full bg-green-50 px-4 py-1.5 text-[10px] font-black text-green-600 uppercase tracking-widest">
                    <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse"></div>
                    Verified
                  </div>
                </div>
                
                <div className="mt-10 grid grid-cols-2 gap-12">
                  <div className="space-y-3">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-300">Net Valuation</p>
                    <p className="text-3xl font-black text-slate-900 tracking-tighter">$142.5M</p>
                  </div>
                  <div className="space-y-3 text-right">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-300">Annual Growth</p>
                    <p className="text-3xl font-black text-blue-600 tracking-tighter">54.2%</p>
                  </div>
                </div>

                <div className="mt-12 rounded-[32px] bg-slate-50 p-8 border border-slate-100">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex -space-x-4">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-12 w-12 overflow-hidden rounded-full border-[3px] border-white shadow-sm ring-1 ring-slate-100">
                          <img src={`https://i.pravatar.cc/100?img=${i + 20}`} alt="User" />
                        </div>
                      ))}
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-white bg-slate-900 text-[10px] font-black text-white shadow-sm">
                        +42
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black text-slate-900">Institutional Bidders</p>
                      <p className="text-xs text-slate-500 font-medium">8 NDAs in final review</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Strategic Accents */}
              <div className="absolute -top-12 -right-12 h-64 w-64 rounded-full bg-blue-600/5 blur-[100px]"></div>
              <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-blue-400/10 blur-[100px]"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Modern Stats Section */}
      <section className="bg-slate-900 py-32 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
           <div className="grid grid-cols-6 h-full w-full border-white/10">
             {[...Array(6)].map((_, i) => <div key={i} className="border-r border-white/20 h-full"></div>)}
           </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="grid grid-cols-2 gap-12 lg:grid-cols-4">
            {[
              { label: 'Total Deal Volume', value: '$8.4B+' },
              { label: 'Asset Liquidity', value: '92%' },
              { label: 'Institutional Users', value: '4.2K+' },
              { label: 'Match Confidence', value: '98.5%' },
            ].map((stat, idx) => (
              <div key={idx} className="space-y-4">
                <p className="text-5xl font-black lg:text-7xl tracking-tighter">{stat.value}</p>
                <p className="text-[11px] text-blue-500 font-extrabold uppercase tracking-[0.3em]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-base font-semibold uppercase tracking-widest text-blue-600">Đặc điểm nổi bật</h2>
            <p className="mt-4 text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">
              Giải pháp toàn diện cho vòng đời M&A
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Data Room Bảo mật',
                desc: 'Phân quyền truy cập tài liệu chi tiết, watermark tự động và mã hóa dữ liệu end-to-end.',
                icon: Shield,
              },
              {
                title: 'AI Matching Engine',
                desc: 'Thuật toán thông minh gợi ý những deal phù hợp nhất với khẩu vị đầu tư của bạn.',
                icon: BarChart3,
              },
              {
                title: 'Thẩm định Số (eDD)',
                desc: 'Công cụ hỗ trợ Due Diligence chuyên nghiệp, theo dõi tiến độ thẩm định thời gian thực.',
                icon: FileText,
              },
              {
                title: 'Mạng lưới Advisor',
                desc: 'Kết nối với các chuyên gia luật, tài chính hàng đầu để hỗ trợ bạn đóng deal thành công.',
                icon: Users,
              },
              {
                title: 'Hợp đồng Điện tử',
                desc: 'Tự động tạo NDA, LOI và ký kết trực tuyến với giá trị pháp lý cao nhất.',
                icon: CheckCircle2,
              },
              {
                title: 'Quy mô Toàn cầu',
                desc: 'Tiếp cận các deal quốc tế và dòng vốn xuyên biên giới một cách dễ dàng.',
                icon: Globe,
              },
            ].map((feature, idx) => (
              <div key={idx} className="group rounded-3xl border border-slate-100 bg-white p-8 transition-all hover:border-blue-100 hover:shadow-xl hover:shadow-blue-500/5">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  <feature.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-slate-900">{feature.title}</h3>
                <p className="mt-4 leading-relaxed text-slate-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Room Showcase Section */}
      <section className="bg-slate-50 py-24 lg:py-32 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-base font-bold uppercase tracking-[0.2em] text-blue-600 mb-6">Security First</h2>
              <h2 className="text-4xl font-bold tracking-tight text-slate-900 lg:text-6xl mb-8">
                Tài liệu của bạn được <span className="text-blue-600 underline decoration-blue-600/20 underline-offset-8">bảo vệ tuyệt đối</span>
              </h2>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed font-medium">
                Virtual Data Room (VDR) của chúng tôi được thiết kế để lưu trữ và chia sẻ các tài liệu nhạy cảm nhất. Với Watermark động và mã hóa AES-256, HUB đảm bảo không ai có thể rò rỉ dữ liệu của doanh nghiệp bạn.
              </p>
              
              <ul className="space-y-6 mb-12">
                {[
                  'Phân quyền xem/tải theo từng đối tác',
                  'Watermark ẩn chứa ID người xem để chống rò rỉ',
                  'Log truy cập chi tiết từng giây (Activity Log)',
                  'Hết hạn truy cập tự động sau khi đóng Deal'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-slate-700 font-bold">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>

              <Link to="/dataroom" className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-8 py-4 text-sm font-bold text-white shadow-xl hover:bg-slate-800 transition-all active:scale-95">
                Xem Demo Data Room
                <ChevronRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-[40px] border border-slate-200 bg-white p-4 shadow-2xl overflow-hidden">
                <div className="rounded-[28px] border border-slate-100 bg-slate-50 p-2 overflow-hidden bg-[url('https://images.unsplash.com/photo-1558449028-b53a39d100fc?q=80&w=1600&auto=format&fit=crop')] aspect-video bg-cover bg-center relative group">
                  <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center">
                     <div className="bg-white/20 backdrop-blur-md rounded-2xl p-8 border border-white/30 text-center max-w-xs">
                        <Lock className="h-12 w-12 text-white mx-auto mb-4" />
                        <h4 className="text-white font-bold text-lg mb-2">Hồ sơ đã được mã hóa</h4>
                        <p className="text-white/70 text-xs font-medium">Bản quyền của M&A Hub © 2024</p>
                     </div>
                  </div>
                </div>
              </div>
              {/* Floating tags */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl border border-slate-100 flex items-center gap-3">
                 <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <Shield className="h-6 w-6" />
                 </div>
                 <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Status</p>
                    <p className="text-xs font-bold text-slate-800">100% Encrypted</p>
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* High-Impact CTA Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-40">
        <div className="relative overflow-hidden rounded-[64px] bg-slate-950 px-8 py-24 text-center text-white lg:py-32">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500 via-transparent to-transparent"></div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-5xl font-black lg:text-[64px] tracking-tighter leading-[0.95]">Experience the <br />Future of M&A.</h2>
            <p className="mt-10 text-lg text-slate-400 font-medium max-w-xl mx-auto">Scale your dealflow with the most advanced M&A infrastructure in the region. Join 4,000+ institutional members today.</p>
            <div className="mt-12 flex flex-wrap justify-center gap-6">
              <Link to="/register" className="inline-flex h-16 items-center justify-center rounded-2xl bg-blue-600 px-12 text-sm font-black uppercase tracking-[0.2em] text-white shadow-[0_20px_50px_rgba(37,99,235,0.3)] transition-all hover:bg-blue-700 hover:-translate-y-1 active:scale-95">
                Join Network
              </Link>
              <Link to="/contact" className="inline-flex h-16 items-center justify-center rounded-2xl border border-slate-700 bg-slate-900 px-12 text-sm font-black uppercase tracking-[0.15em] text-white transition-all hover:bg-slate-800 active:scale-95">
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
