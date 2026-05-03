import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, Folder, Lock, Download, Eye, 
  ChevronRight, Shield, ShieldCheck, Search,
  ArrowLeft, Clock, User
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/common/Footer';

const FILES = [
  { id: 1, name: 'Bao-cao-tai-chinh-2023.pdf', type: 'financial', size: '2.4 MB', date: '12/03/2024', status: 'viewable' },
  { id: 2, name: 'Danh-sach-khach-hang-key.xlsx', type: 'commercial', size: '1.1 MB', date: '10/03/2024', status: 'locked' },
  { id: 3, name: 'Bang-luong-nhan-su-2024.pdf', type: 'hr', size: '850 KB', date: '05/03/2024', status: 'locked' },
  { id: 4, name: 'Giay-phep-kinh-doanh.pdf', type: 'legal', size: '4.2 MB', date: '01/01/2024', status: 'viewable' },
];

export default function DataRoom() {
  const [activeFolder, setActiveFolder] = useState('All');

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between mb-10">
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-400 hover:text-slate-600 transition-all shadow-sm">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-slate-900">Virtual Data Room</h1>
                <span className="rounded-full bg-blue-50 px-3 py-0.5 text-[10px] font-bold text-blue-600 uppercase tracking-widest border border-blue-100">Project: Fintech Hub</span>
              </div>
              <p className="mt-1 text-sm text-slate-500 font-medium">Bảo mật đa lớp bởi M&A Hub Security</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
             <div className="hidden sm:flex items-center gap-2 rounded-xl bg-green-50 px-4 py-2 border border-green-100 shadow-sm">
               <ShieldCheck className="h-4 w-4 text-green-600" />
               <span className="text-xs font-bold text-green-700">Quyền truy cập: Full Access</span>
             </div>
             <button className="flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-bold text-white shadow-lg hover:bg-slate-800 transition-all active:scale-95">
               <Download className="h-4 w-4" />
               Tải tất cả (.zip)
             </button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-4">
          {/* Sidebar - Folders */}
          <aside className="space-y-2">
            {[
              { name: 'Tất cả tài liệu', icon: Folder, count: 12, id: 'All' },
              { name: 'Hồ sơ pháp lý', icon: Shield, count: 4, id: 'legal' },
              { name: 'Báo cáo tài chính', icon: FileText, count: 5, id: 'financial' },
              { name: 'Hợp đồng thương mại', icon: Lock, count: 2, id: 'commercial' },
              { name: 'Nhân sự & Lương', icon: User, count: 1, id: 'hr' },
            ].map((folder) => (
              <button 
                key={folder.id}
                onClick={() => setActiveFolder(folder.id)}
                className={`flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-sm font-bold transition-all ${
                  activeFolder === folder.id 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                    : 'text-slate-600 hover:bg-white hover:shadow-sm'
                }`}
              >
                <div className="flex items-center gap-3">
                  <folder.icon className="h-5 w-5" />
                  {folder.name}
                </div>
                <span className={`text-[10px] ${activeFolder === folder.id ? 'text-blue-100' : 'text-slate-400'}`}>
                  {folder.count}
                </span>
              </button>
            ))}

            <div className="mt-8 rounded-3xl bg-amber-50 p-6 border border-amber-100">
               <div className="flex items-center gap-2 text-amber-800 font-bold text-sm mb-3">
                 <Clock className="h-4 w-4" />
                 Nhắc nhở bảo mật
               </div>
               <p className="text-[11px] text-amber-700 leading-relaxed font-medium">
                 Tất cả file tải về đều được chèn Watermark ẩn danh tính người xem. Hành vi chia sẻ tài liệu ra ngoài sẽ bị xử lý theo cam kết NDA.
               </p>
            </div>
          </aside>

          {/* Explorer Area */}
          <main className="lg:col-span-3 space-y-6">
            {/* Toolbar */}
            <div className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm border border-slate-100">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Tìm kiếm tài liệu..." 
                  className="w-full bg-transparent pl-10 pr-4 py-1 text-sm border-none focus:ring-0 font-medium" 
                />
              </div>
              <div className="flex items-center gap-4">
                 <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Hiển thị: Danh sách</span>
              </div>
            </div>

            {/* Files List */}
            <div className="rounded-3xl bg-white shadow-sm border border-slate-100 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-slate-50/50 border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tên tài liệu</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Dung lượng</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ngày tải lên</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Hành động</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {FILES.map((file) => (
                    <tr key={file.id} className="group hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                             file.status === 'locked' ? 'bg-slate-100 text-slate-400' : 'bg-blue-50 text-blue-600'
                          }`}>
                            {file.status === 'locked' ? <Lock className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900 leading-none">{file.name}</p>
                            <p className="mt-1 text-[10px] text-slate-400 uppercase tracking-wider">{file.type}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs font-medium text-slate-500">{file.size}</td>
                      <td className="px-6 py-4 text-xs font-medium text-slate-500">{file.date}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button 
                            disabled={file.status === 'locked'}
                            className="p-2 text-slate-400 hover:text-blue-600 transition-colors disabled:opacity-30"
                          >
                            <Eye className="h-5 w-5" />
                          </button>
                          <button 
                            disabled={file.status === 'locked'}
                            className="p-2 text-slate-400 hover:text-blue-600 transition-colors disabled:opacity-30"
                          >
                            <Download className="h-5 w-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="p-8 text-center bg-slate-50/30 border-t border-slate-100">
                 <p className="text-xs text-slate-400 font-medium italic">Vui lòng liên hệ Advisor để yêu cầu mở khóa các tài liệu bị giới hạn.</p>
              </div>
            </div>
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
}
