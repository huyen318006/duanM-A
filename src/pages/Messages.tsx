import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, Send, Paperclip, MoreVertical, 
  ArrowLeft, Phone, Video, Info, User, 
  FileText, Shield, CheckCheck 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const MOCK_CONVERSATIONS = [
  { id: 1, name: 'Advisor: Trần Hùng', avatar: 'https://i.pravatar.cc/100?img=11', lastMsg: 'Đã nhận được bản nháp LOI chưa anh?', time: '10:30 AM', unread: 2, online: true },
  { id: 2, name: 'Investor: Nguyễn Lan', avatar: 'https://i.pravatar.cc/100?img=32', lastMsg: 'Vui lòng mở quyền xem HR Data Room', time: 'Hôm qua', unread: 0, online: false },
  { id: 3, name: 'Legal Hub: Support', avatar: 'https://i.pravatar.cc/100?img=5', lastMsg: 'Hồ sơ KYC đã được duyệt.', time: '2 ngày trước', unread: 0, online: true },
];

const MOCK_MESSAGES = [
  { id: 1, text: 'Chào anh, tôi là Hùng - Advisor phụ trách deal Fintech.', sender: 'them', time: '09:00 AM' },
  { id: 2, text: 'Tôi đã xem qua profile của anh và thấy rất phù hợp.', sender: 'them', time: '09:01 AM' },
  { id: 3, text: 'Chào Hùng, rất vui được làm việc cùng. Tôi muốn trao đổi thêm về Timeline thẩm định.', sender: 'me', time: '09:05 AM' },
  { id: 4, text: 'Dự kiến chúng ta sẽ mất khoảng 2 tuần cho Financial DD.', sender: 'them', time: '10:30 AM' },
];

export default function Messages() {
  const [selectedChat, setSelectedChat] = useState(MOCK_CONVERSATIONS[0]);
  const [message, setMessage] = useState('');

  return (
    <div className="flex h-screen bg-white pt-16">
      {/* Sidebar - Chat List */}
      <aside className="w-full border-r border-slate-100 md:w-80 lg:w-96 flex flex-col">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-slate-900">Tin nhắn</h1>
          <div className="relative mt-6">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Tìm kiếm hội thoại..." 
              className="w-full rounded-xl border-none bg-slate-100 pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500/20 transition-all font-medium" 
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-2">
          {MOCK_CONVERSATIONS.map((chat) => (
            <button 
              key={chat.id}
              onClick={() => setSelectedChat(chat)}
              className={`flex w-full items-center gap-4 rounded-2xl p-4 transition-all ${
                selectedChat.id === chat.id ? 'bg-blue-50' : 'hover:bg-slate-50'
              }`}
            >
              <div className="relative">
                <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-white shadow-sm">
                  <img src={chat.avatar} alt="" />
                </div>
                {chat.online && (
                  <div className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-green-500" />
                )}
              </div>
              <div className="flex-1 text-left">
                <div className="flex items-center justify-between">
                  <span className={`text-sm font-bold ${selectedChat.id === chat.id ? 'text-blue-900' : 'text-slate-900'}`}>
                    {chat.name}
                  </span>
                  <span className="text-[10px] font-medium text-slate-400">{chat.time}</span>
                </div>
                <div className="mt-1 flex items-center justify-between">
                  <p className="line-clamp-1 text-xs text-slate-500 font-medium">{chat.lastMsg}</p>
                  {chat.unread > 0 && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                      {chat.unread}
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="hidden flex-1 flex-col bg-slate-50 md:flex">
        {/* Chat Header */}
        <header className="flex h-20 items-center justify-between border-b border-slate-100 bg-white px-8">
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 overflow-hidden rounded-full">
              <img src={selectedChat.avatar} alt="" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">{selectedChat.name}</h3>
              <p className="text-[10px] font-medium text-green-600 uppercase tracking-widest">
                {selectedChat.online ? 'Online' : 'Offline'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="rounded-full p-2.5 text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-colors">
              <Video className="h-5 w-5" />
            </button>
            <button className="rounded-full p-2.5 text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-colors">
              <Phone className="h-5 w-5" />
            </button>
            <button className="rounded-full p-2.5 text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-colors">
              <Info className="h-5 w-5" />
            </button>
          </div>
        </header>

        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          <div className="flex justify-center">
            <span className="rounded-full border border-slate-100 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">Hôm nay</span>
          </div>

          {MOCK_MESSAGES.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[70%] space-y-1`}>
                <div className={`rounded-2xl px-5 py-3 text-sm font-medium shadow-sm ${
                  msg.sender === 'me' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white text-slate-700 rounded-tl-none border border-slate-100'
                }`}>
                  {msg.text}
                </div>
                <div className={`flex items-center gap-2 px-1 ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <span className="text-[10px] text-slate-400 font-medium">{msg.time}</span>
                  {msg.sender === 'me' && <CheckCheck className="h-3 w-3 text-blue-600" />}
                </div>
              </div>
            </div>
          ))}
          
          <div className="flex justify-center">
             <div className="flex items-center gap-2 rounded-xl bg-blue-50/50 px-4 py-2 border border-blue-100">
               <Shield className="h-3.5 w-3.5 text-blue-600" />
               <span className="text-[10px] font-bold text-blue-700 uppercase tracking-widest">Cuộc hội thoại đã được mã hóa End-to-End</span>
             </div>
          </div>
        </div>

        {/* Chat Input */}
        <div className="bg-white p-6 border-t border-slate-100">
          <div className="flex items-center gap-4 bg-slate-100 rounded-2xl px-4 py-1">
            <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
              <Paperclip className="h-5 w-5" />
            </button>
            <input 
              type="text" 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Nhập nội dung tin nhắn..." 
              className="flex-1 border-none bg-transparent py-3 text-sm focus:ring-0 font-medium text-slate-700" 
            />
            <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-500/20 active:scale-95 transition-all">
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
