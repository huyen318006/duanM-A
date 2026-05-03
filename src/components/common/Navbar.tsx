import { Navigation, Menu, X, User, MessageSquare, TrendingUp } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const [isLoggedIn] = useState(true); // Mocking logged in state

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Tìm Deal', href: '/deals' },
    { name: 'Đăng Deal', href: '/sell' },
    { name: 'Cộng đồng', href: '/community' },
  ];

  const isHome = location.pathname === '/';

  return (
    <nav className={cn(
      "fixed top-0 z-50 w-full transition-all duration-500",
      scrolled 
        ? "bg-white/80 backdrop-blur-xl border-b border-slate-200/60 py-3 shadow-xl shadow-slate-900/5 px-4" 
        : "bg-transparent py-6 px-4"
    )}>
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white shadow-2xl transition-transform group-hover:scale-110">
            <TrendingUp className="h-5 w-5 text-blue-400" />
          </div>
          <div className="flex flex-col">
            <span className={cn(
              "text-lg font-black tracking-tighter transition-colors leading-none",
              !scrolled && isHome ? "text-white" : "text-slate-900"
            )}>DealFlow</span>
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-blue-600 leading-none mt-1">PRO HUB</span>
          </div>
        </Link>
        
        {/* Desktop Links */}
        <div className="hidden items-center gap-10 lg:flex">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.href} 
              className={cn(
                "text-[11px] font-extrabold uppercase tracking-[0.15em] transition-all hover:text-blue-600",
                location.pathname === link.href 
                  ? "text-blue-600 shadow-[0_2px_0_0_currentColor]" 
                  : (!scrolled && isHome ? "text-white/70 hover:text-white" : "text-slate-500 hover:text-slate-900")
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-6">
          {!isLoggedIn ? (
            <>
              <Link to="/login" className={cn(
                "hidden text-[11px] font-extrabold uppercase tracking-[0.15em] transition-colors md:block",
                !scrolled && isHome ? "text-white/70 hover:text-white" : "text-slate-500 hover:text-slate-900"
              )}>Sign In</Link>
              <Link to="/register" className="inline-flex h-12 items-center justify-center rounded-2xl bg-blue-600 px-8 text-[11px] font-extrabold uppercase tracking-[0.15em] text-white shadow-2xl shadow-blue-500/20 hover:bg-blue-700 transition-all hover:-translate-y-0.5 active:scale-95">
                Join Network
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-6">
              <Link to="/messages" className={cn(
                "relative p-1.5 transition-colors",
                !scrolled && isHome ? "text-white/70 hover:text-white" : "text-slate-400 hover:text-blue-600"
              )}>
                <MessageSquare className="h-5 w-5" />
                <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-blue-600 ring-2 ring-white"></span>
              </Link>
              <Link to="/dashboard" className="flex items-center gap-3 rounded-2xl bg-slate-100 p-1 pr-6 transition-all hover:bg-slate-200">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white shadow-lg">
                  <User className="h-4 w-4" />
                </div>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-slate-800">Console</span>
              </Link>
            </div>
          )}
          
          {/* Mobile menu button */}
          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white p-4">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.href} 
                className="text-base font-medium text-slate-600"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-4 border-t border-slate-50 text-center">
              <Link to="/login" className="py-2 text-sm font-medium text-slate-600">Đăng nhập</Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
