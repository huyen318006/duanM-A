import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, DollarSign, Target, FileText, ChevronRight, 
  ChevronLeft, CheckCircle2, Shield, Info, PlusCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

const STEPS = [
  { id: 1, name: 'Thông tin cơ bản', icon: Building2 },
  { id: 2, name: 'Tài chính 3 năm', icon: DollarSign },
  { id: 3, name: 'Cấu trúc M&A', icon: CheckCircle2 },
  { id: 4, name: 'Mục tiêu chiến lược', icon: Target },
  { id: 5, name: 'Tài liệu & NDA', icon: FileText },
];

export default function DealSubmission() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, STEPS.length));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-slate-50 pt-24 pb-20">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-[40px] border border-slate-200 bg-white p-12 shadow-xl shadow-slate-200/50"
          >
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
              <Shield className="h-10 w-10" />
            </div>
            <h1 className="mt-8 text-3xl font-bold text-slate-900">Gửi Deal thành công!</h1>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Deal của bạn đã được gửi tới hệ thống kiểm duyệt. Chúng tôi sẽ phản hồi kết quả trong vòng 24-48 giờ làm việc sau khi xác thực hồ sơ năng lực doanh nghiệp.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link to="/dashboard" className="rounded-xl bg-slate-900 px-8 py-3 text-sm font-bold text-white transition-all hover:bg-slate-800 active:scale-95">
                Về Dashboard
              </Link>
              <Link to="/deals" className="rounded-xl border border-slate-200 bg-white px-8 py-3 text-sm font-bold text-slate-700 transition-all hover:bg-slate-50 active:scale-95">
                Xem Deal khác
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Progress Stepper */}
        <div className="mb-12">
          <div className="flex justify-between items-center relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -z-10 -translate-y-1/2"></div>
            {STEPS.map((step) => (
              <div key={step.id} className="flex flex-col items-center">
                <div 
                  className={`flex h-12 w-12 items-center justify-center rounded-full border-4 transition-all duration-300 ${
                    currentStep >= step.id 
                      ? 'border-blue-100 bg-blue-600 text-white' 
                      : 'border-slate-100 bg-white text-slate-400'
                  }`}
                >
                  <step.icon className="h-5 w-5" />
                </div>
                <span className={`mt-3 text-[10px] font-bold uppercase tracking-widest ${
                  currentStep >= step.id ? 'text-blue-600' : 'text-slate-400'
                }`}>
                  {step.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Form Area */}
          <div className="lg:col-span-2">
            <motion.div 
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
            >
              <h2 className="text-2xl font-bold text-slate-900">{STEPS[currentStep - 1].name}</h2>
              <p className="mt-2 text-sm text-slate-500">Vui lòng cung cấp thông tin trung thực để tăng tỷ lệ matching với nhà đầu tư.</p>

              <div className="mt-10 space-y-6">
                <AnimatePresence mode="wait">
                  {currentStep === 1 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                      <div className="grid gap-6 sm:grid-cols-2">
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Tên Deal / Dự án</label>
                          <input type="text" placeholder="Ví dụ: Chuỗi nhà thuốc thông minh" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Ngành nghề</label>
                          <select className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-blue-500 focus:outline-none">
                            <option>Fintech</option>
                            <option>Logistics</option>
                            <option>E-commerce</option>
                            <option>HealthTech</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Tóm tắt doanh nghiệp (Teaser)</label>
                        <textarea rows={4} placeholder="Mô tả ngắn gọn về doanh nghiệp của bạn..." className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-blue-500 focus:outline-none"></textarea>
                      </div>
                    </motion.div>
                  )}

                  {currentStep === 2 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 flex gap-3 text-blue-700 text-sm">
                        <Info className="h-5 w-5 flex-shrink-0" />
                        Dữ liệu tài chính sẽ được ẩn danh cho đến khi nhà đầu tư hoàn tất ký NDA.
                      </div>
                      {[2023, 2022, 2021].map((year) => (
                        <div key={year} className="grid grid-cols-3 gap-4 p-4 rounded-2xl border border-slate-100 bg-slate-50">
                          <div className="flex items-center text-sm font-bold text-slate-700">Năm {year}</div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold uppercase text-slate-400">Doanh thu ($)</label>
                            <input type="number" className="w-full rounded-lg border-slate-200 py-2 text-sm" />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold uppercase text-slate-400">EBITDA ($)</label>
                            <input type="number" className="w-full rounded-lg border-slate-200 py-2 text-sm" />
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {/* Other steps simplified for brevity */}
                  {currentStep > 2 && (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <div className="h-20 w-20 rounded-full bg-slate-100 flex items-center justify-center text-slate-300 mb-6 font-bold text-4xl">
                        {currentStep}
                      </div>
                      <h4 className="text-lg font-bold text-slate-900">Nội dung đang được soạn thảo</h4>
                      <p className="mt-2 text-sm text-slate-500">Vui lòng điền thông tin tượng trưng cho các bước tiếp theo.</p>
                    </div>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-12 flex justify-between pt-8 border-t border-slate-100">
                <button 
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-500 hover:bg-slate-50 disabled:opacity-50"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Quay lại
                </button>
                {currentStep === STEPS.length ? (
                  <button 
                    onClick={() => setIsSubmitted(true)}
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700 active:scale-95"
                  >
                    Gửi Deal ngay
                  </button>
                ) : (
                  <button 
                    onClick={nextStep}
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-8 py-3 text-sm font-bold text-white shadow-lg hover:bg-slate-800 active:scale-95"
                  >
                    Tiếp theo
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </button>
                )}
              </div>
            </motion.div>
          </div>

          {/* Sidebar Guidelines */}
          <div className="space-y-6">
            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-bold text-slate-900">Hướng dẫn đăng Deal</h3>
              <ul className="mt-6 space-y-4">
                {[
                  'Cung cấp báo cáo tài chính được kiểm toán sẽ tăng 60% tỷ lệ matching.',
                  'Thông tin NDA cần rõ ràng để bảo vệ doanh nghiệp.',
                  'Hình ảnh teaser nên là biểu tượng hoặc ảnh industry, không lộ danh tính.',
                  'Mục tiêu chiến lược là yếu tố thu hút nhà đầu tư tổ chức.'
                ].map((tip, i) => (
                  <li key={i} className="flex gap-3 text-xs leading-relaxed text-slate-500">
                    <span className="h-5 w-5 flex-shrink-0 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 font-bold">{i + 1}</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-3xl bg-slate-900 p-6 text-white">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center">
                  <Shield className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold">Bảo hành Deal</h4>
                  <p className="text-[10px] text-blue-400 uppercase tracking-widest">Premium Support</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-400">
                Hub hỗ trợ tối ưu Pitch Deck và chuẩn bị hồ sơ cho các deal có định giá trên $5M hoàn toàn miễn phí.
              </p>
              <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 py-3 text-xs font-bold text-white hover:bg-slate-800 transition-all">
                <PlusCircle className="h-4 w-4" />
                Đăng ký dịch vụ hỗ trợ
              </button>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
