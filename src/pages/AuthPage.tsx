import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Github, Chrome, Navigation } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function AuthPage({ mode = 'login' }: { mode?: 'login' | 'register' }) {
  const [isLogin, setIsLogin] = useState(mode === 'login');
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Simulate auth
    navigate('/deals');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 pt-20">
      <div className="w-full max-w-md">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2 mb-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Navigation className="h-6 w-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">M&A HUB</span>
          </Link>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            {isLogin ? 'Chào mừng trở lại' : 'Tạo tài khoản mới'}
          </h2>
          <p className="mt-2 text-slate-500">
            {isLogin ? 'Đăng nhập để quản lý các thương vụ của bạn' : 'Bắt đầu hành trình M&A chuyên nghiệp của bạn'}
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50"
        >
          <form className="space-y-6" onSubmit={handleSubmit}>
            {!isLogin && (
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Họ và tên</label>
                <input 
                  type="text" 
                  required
                  placeholder="Nguyễn Văn A"
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all font-medium" 
                />
              </div>
            )}
            
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Email doanh nghiệp</label>
              <div className="relative mt-2">
                <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input 
                  type="email" 
                  required
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all font-medium" 
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Mật khẩu</label>
              <div className="relative mt-2">
                <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all" 
                />
              </div>
              {isLogin && (
                <div className="mt-2 text-right">
                  <button type="button" className="text-xs font-medium text-blue-600 hover:underline underline-offset-4">Quên mật khẩu?</button>
                </div>
              )}
            </div>

            <button type="submit" className="flex w-full items-center justify-center rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-700 active:scale-95">
              {isLogin ? 'Đăng nhập ngay' : 'Đăng ký tài khoản'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-100"></div>
            </div>
            <div className="relative flex justify-center text-xs font-medium uppercase tracking-widest text-slate-400">
              <span className="bg-white px-4">Hoặc tiếp tục với</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-3 text-sm font-bold text-slate-700 transition-all hover:bg-slate-50">
              <Chrome className="h-4 w-4" />
              Google
            </button>
            <button className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-3 text-sm font-bold text-slate-700 transition-all hover:bg-slate-50">
              <Github className="h-4 w-4" />
              LinkedIn
            </button>
          </div>
        </motion.div>

        <p className="mt-8 text-center text-sm text-slate-500">
          {isLogin ? 'Chưa có tài khoản?' : 'Đã có tài khoản?'}
          <button 
            onClick={() => setIsLogin(!isLogin)} 
            className="ml-1.5 font-bold text-blue-600 hover:underline underline-offset-4"
          >
            {isLogin ? 'Đăng ký ngay' : 'Đăng nhập ngay'}
          </button>
        </p>
      </div>
    </div>
  );
}
