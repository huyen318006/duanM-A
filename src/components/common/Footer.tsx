import { Navigation } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-blue-600 text-white">
                <Navigation className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold tracking-tight text-slate-900">M&A HUB</span>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-slate-500">
              Nền tảng số hóa giao dịch M&A hàng đầu Việt Nam. Kết nối chính xác, an toàn và chuyên nghiệp.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-slate-900">Nền tảng</h4>
            <ul className="mt-6 space-y-4 text-sm text-slate-500">
              <li><Link to="/deals" className="hover:text-blue-600 transition-colors">Tìm kiếm Deal</Link></li>
              <li><Link to="/listings" className="hover:text-blue-600 transition-colors">Danh sách doanh nghiệp</Link></li>
              <li><Link to="/investors" className="hover:text-blue-600 transition-colors">Mạng lưới nhà đầu tư</Link></li>
              <li><Link to="/pricing" className="hover:text-blue-600 transition-colors">Bảng giá</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-slate-900">Tài nguyên</h4>
            <ul className="mt-6 space-y-4 text-sm text-slate-500">
              <li><Link to="/blog" className="hover:text-blue-600 transition-colors">Blog & Kiến thức</Link></li>
              <li><Link to="/reports" className="hover:text-blue-600 transition-colors">Báo cáo thị trường</Link></li>
              <li><Link to="/legal" className="hover:text-blue-600 transition-colors">Quy định pháp lý</Link></li>
              <li><Link to="/help" className="hover:text-blue-600 transition-colors">Trung tâm hỗ trợ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-slate-900">Liên hệ</h4>
            <ul className="mt-6 space-y-4 text-sm text-slate-500">
              <li>Hotline: 1900 6789</li>
              <li>Email: contact@manhub.vn</li>
              <li>Địa chỉ: Bitexco Financial Tower, Quận 1, TPHCM</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-slate-100 pt-8 md:flex-row">
          <p className="text-xs text-slate-400">© 2024 M&A Hub. Tất cả quyền được bảo lưu.</p>
          <div className="flex gap-6 text-xs text-slate-400">
            <Link to="/terms" className="hover:text-blue-600 transition-colors">Điều khoản sử dụng</Link>
            <Link to="/privacy" className="hover:text-blue-600 transition-colors">Chính sách bảo mật</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
