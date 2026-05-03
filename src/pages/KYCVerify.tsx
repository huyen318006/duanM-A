import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Upload, CheckCircle, AlertCircle, Camera, FileCheck, ArrowRight, UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/common/Footer';

export default function KYCVerify() {
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'verifying' | 'completed'>('idle');

  const startUpload = () => {
    setStatus('uploading');
    setTimeout(() => {
      setStatus('verifying');
      setTimeout(() => {
        setStatus('completed');
      }, 2000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-500/20">
            <Shield className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Xác thực danh tính (KYC)</h1>
          <p className="mt-2 text-slate-500">Yêu cầu bắt buộc để tham gia các giao dịch M&A bảo mật cao.</p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50">
          {status === 'completed' ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-10"
            >
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
                <CheckCircle className="h-10 w-10" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Xác thực hoàn tất!</h2>
              <p className="mt-4 text-slate-600">Hồ sơ của bạn đã được xác minh thành công. Bạn hiện có quyền truy cập vào các Data Room bảo mật.</p>
              <Link to="/dashboard" className="mt-8 inline-flex items-center justify-center rounded-xl bg-blue-600 px-8 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-95">
                Quay lại Dashboard
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </motion.div>
          ) : (
            <>
              {/* Stepper */}
              <div className="mb-10 flex justify-between">
                {[
                  { id: 1, label: 'Giấy tờ', icon: FileCheck },
                  { id: 2, label: 'Khuôn mặt', icon: Camera },
                  { id: 3, label: 'Xác nhận', icon: UserCheck },
                ].map((s) => (
                  <div key={s.id} className="flex flex-col items-center gap-2">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl border-2 transition-all ${
                      step >= s.id ? 'border-blue-600 bg-blue-50 text-blue-600 font-bold' : 'border-slate-100 text-slate-300'
                    }`}>
                      <s.icon className="h-5 w-5" />
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-widest ${
                      step >= s.id ? 'text-blue-600' : 'text-slate-400'
                    }`}>
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-8">
                {step === 1 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <h3 className="text-lg font-bold text-slate-900">Tải lên giấy tờ tùy thân</h3>
                    <p className="text-sm text-slate-500 mt-1">Hỗ trợ CCCD, Passport hoặc Bằng lái xe.</p>
                    
                    <div className="mt-6 flex flex-col gap-4">
                      <div className="group relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-12 transition-all hover:border-blue-300 hover:bg-blue-50/30">
                        <Upload className="h-10 w-10 text-slate-400 group-hover:text-blue-500" />
                        <p className="mt-4 text-sm font-medium text-slate-600">Kéo thả hoặc <span className="text-blue-600 font-bold">chọn tệp</span></p>
                        <p className="mt-1 text-xs text-slate-400">Mặt trước giấy tờ (PNG, JPG tối đa 5MB)</p>
                        <input type="file" className="absolute inset-0 cursor-pointer opacity-0" />
                      </div>
                      <div className="group relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-12 transition-all hover:border-blue-300 hover:bg-blue-50/30">
                        <Upload className="h-10 w-10 text-slate-400 group-hover:text-blue-500" />
                        <p className="mt-4 text-sm font-medium text-slate-600">Mặt sau giấy tờ</p>
                        <input type="file" className="absolute inset-0 cursor-pointer opacity-0" />
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <h3 className="text-lg font-bold text-slate-900">Xác thực khuôn mặt (FaceID)</h3>
                    <p className="text-sm text-slate-500 mt-1">Vui lòng đảm bảo ánh sáng tốt và không đeo kính đen.</p>
                    <div className="mt-8 flex justify-center">
                      <div className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-blue-100 bg-slate-100">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Camera className="h-16 w-16 text-slate-300" />
                        </div>
                        {/* Simulation of a scanner beam */}
                        <motion.div 
                          animate={{ top: ['0%', '100%', '0%'] }}
                          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                          className="absolute left-0 top-0 h-1 w-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)] shadow-blue-500"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                <div className="flex gap-4 pt-8">
                  <button 
                    onClick={() => setStep(s => Math.max(1, s - 1))}
                    disabled={status !== 'idle' || step === 1}
                    className="flex-1 rounded-xl border border-slate-200 bg-white py-3 text-sm font-bold text-slate-600 transition-all hover:bg-slate-50 disabled:opacity-50"
                  >
                    Quay lại
                  </button>
                  {step < 2 ? (
                    <button 
                      onClick={() => setStep(2)}
                      className="flex-1 rounded-xl bg-blue-600 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-95"
                    >
                      Tiếp theo
                    </button>
                  ) : (
                    <button 
                      onClick={startUpload}
                      disabled={status !== 'idle'}
                      className="flex-1 rounded-xl bg-blue-600 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-70"
                    >
                      {status === 'idle' ? 'Xác thực ngay' : status === 'uploading' ? 'Đang tải lên...' : 'Đang xử lý AI...'}
                    </button>
                  )}
                </div>

                <div className="rounded-2xl bg-amber-50 p-4 flex gap-3 text-amber-700 text-xs leading-relaxed">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  Dữ liệu của bạn được mã hóa theo tiêu chuẩn AES-256 và chỉ được sử dụng cho mục đích xác thực giao dịch theo quy định của pháp luật.
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
