import React, { useState, useEffect } from 'react';
import { HelpCircle, Plus, Send, X, ClipboardList, CheckCircle, MessageSquare, AlertCircle } from 'lucide-react';
import { UserRole } from '../types';

interface SupportViewProps {
  activeRole: UserRole;
  showAlert: (message: string, type?: 'info' | 'success' | 'warning' | 'danger', title?: string) => void;
}

interface TicketMessage {
  sender: 'user' | 'support';
  senderName: string;
  message: string;
  time: string;
}

interface SupportTicket {
  id: string;
  subject: string;
  category: 'Teknik Sorun' | 'Muhasebe/Fatura' | 'Sevkiyat/Lojistik' | 'Diğer';
  priority: 'Düşük' | 'Orta' | 'Yüksek';
  status: 'Açık' | 'Cevaplandı' | 'Çözüldü';
  date: string;
  description: string;
  messages: TicketMessage[];
}

export default function SupportView({ activeRole, showAlert }: SupportViewProps) {
  const [tickets, setTickets] = useState<SupportTicket[]>([
    {
      id: 'SUP-9042',
      subject: 'Kargo Takip Sinyal Kesintisi',
      category: 'Sevkiyat/Lojistik',
      priority: 'Orta',
      status: 'Açık',
      date: '16.10.2023',
      description: 'Austin, TX sevk güzergahındaki kargo aracının anlık GPS verileri ana panelimize ulaşmıyor. Beacon verici hatası olabilir.',
      messages: [
        {
          sender: 'user',
          senderName: 'Marcus Thorne',
          message: 'Austin güzergahındaki takip sinyalleri kesildi, harita koordinatları güncellenmiyor.',
          time: '16.10.2023 - 10:15'
        },
        {
          sender: 'support',
          senderName: 'Müşteri Temsilcisi (Can)',
          message: 'Merhaba Marcus Bey, Austin koordinat sunucularımızda kısa süreli bir bakım çalışması bulunmaktadır. 1 saat içinde sinyaller normale dönecektir.',
          time: '16.10.2023 - 10:30'
        }
      ]
    },
    {
      id: 'SUP-8392',
      subject: 'Vade Tarihi Güncelleme Yetkisi',
      category: 'Muhasebe/Fatura',
      priority: 'Yüksek',
      status: 'Cevaplandı',
      date: '15.10.2023',
      description: 'Cari fatura vadelerini uzatma veya geri çekme yetkisini muhasebe paneline tanımlamak istiyoruz.',
      messages: [
        {
          sender: 'user',
          senderName: 'Emma Stone',
          message: 'Fatura vade güncelleme yetkisi rolümüze atanabilir mi?',
          time: '15.10.2023 - 14:00'
        },
        {
          sender: 'support',
          senderName: 'Destek Ekibi (Zeynep)',
          message: 'Emma Hanım, yönetici rolü üzerinden (Alex Rivera) ayarlar panelinden muhasebe rolünün yetkilerini güncelleyebilirsiniz. Detaylı bilgi kılavuzda yer almaktadır.',
          time: '15.10.2023 - 15:45'
        }
      ]
    },
    {
      id: 'SUP-4921',
      subject: 'Müşteri Listesi CSV Aktarım Hatası',
      category: 'Teknik Sorun',
      priority: 'Düşük',
      status: 'Çözüldü',
      date: '12.10.2023',
      description: 'Müşteri raporlarını Excel/CSV olarak dışa aktarırken Türkçe karakterler bozuk görünüyor.',
      messages: [
        {
          sender: 'user',
          senderName: 'Sarah Jenkins',
          message: 'Müşteri CSV dosyasında Türkçe harfler (ş, ğ, ı, vb.) bozuk iniyor.',
          time: '12.10.2023 - 09:30'
        },
        {
          sender: 'support',
          senderName: 'Geliştirici (Murat)',
          message: 'Sorun UTF-8 BOM başlığı eklenerek giderilmiştir. Artık dosyaları doğrudan Excel ile sorunsuz açabilirsiniz.',
          time: '12.10.2023 - 11:20'
        }
      ]
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);

  // New ticket fields
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState<SupportTicket['category']>('Teknik Sorun');
  const [priority, setPriority] = useState<SupportTicket['priority']>('Orta');
  const [desc, setDesc] = useState('');

  // Chat message input
  const [chatMessage, setChatMessage] = useState('');

  // Load from localStorage if present
  useEffect(() => {
    const saved = localStorage.getItem('orderflow_support_tickets');
    if (saved) {
      try {
        setTickets(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse support tickets', e);
      }
    }
  }, []);

  const saveTicketsState = (updated: SupportTicket[]) => {
    setTickets(updated);
    localStorage.setItem('orderflow_support_tickets', JSON.stringify(updated));
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !desc) {
      showAlert("Lütfen konu ve açıklama alanlarını doldurun.", "warning", "Eksik Alanlar");
      return;
    }

    const newTicket: SupportTicket = {
      id: `SUP-${Math.floor(1000 + Math.random() * 9000)}`,
      subject,
      category,
      priority,
      status: 'Açık',
      date: new Date().toLocaleDateString('tr-TR'),
      description: desc,
      messages: [
        {
          sender: 'user',
          senderName: activeRole === 'Admin' ? 'Alex Rivera' : activeRole === 'Sales' ? 'Sarah Jenkins' : activeRole === 'Accounting' ? 'Emma Stone' : 'Marcus Thorne',
          message: desc,
          time: `${new Date().toLocaleDateString('tr-TR')} - ${new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}`
        }
      ]
    };

    const newList = [newTicket, ...tickets];
    saveTicketsState(newList);

    showAlert("Destek talebiniz başarıyla oluşturulmuştur. Destek ekibimiz en kısa sürede dönüş sağlayacaktır.", "success", "Talep İletildi");

    // Reset form
    setSubject('');
    setDesc('');
    setShowAddForm(false);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicket || !chatMessage.trim()) return;

    const userMsg: TicketMessage = {
      sender: 'user',
      senderName: activeRole === 'Admin' ? 'Alex Rivera' : activeRole === 'Sales' ? 'Sarah Jenkins' : activeRole === 'Accounting' ? 'Emma Stone' : 'Marcus Thorne',
      message: chatMessage,
      time: `${new Date().toLocaleDateString('tr-TR')} - ${new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}`
    };

    const updatedMessages = [...selectedTicket.messages, userMsg];
    
    // Simulate support representative response after 2 seconds
    const updatedTicket: SupportTicket = {
      ...selectedTicket,
      messages: updatedMessages,
      status: 'Açık'
    };

    const newTickets = tickets.map(t => t.id === selectedTicket.id ? updatedTicket : t);
    saveTicketsState(newTickets);
    setSelectedTicket(updatedTicket);
    setChatMessage('');

    // Trigger simulated reply
    setTimeout(() => {
      const autoReply: TicketMessage = {
        sender: 'support',
        senderName: 'Destek Robotu',
        message: 'Mesajınızı aldık. İlgili destek uzmanımız talebinizi inceleyip kısa süre içerisinde detaylı dönüş sağlayacaktır.',
        time: `${new Date().toLocaleDateString('tr-TR')} - ${new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}`
      };
      
      const newMessagesWithReply = [...updatedMessages, autoReply];
      const ticketWithReply: SupportTicket = {
        ...updatedTicket,
        messages: newMessagesWithReply,
        status: 'Cevaplandı'
      };

      const finalTickets = tickets.map(t => t.id === selectedTicket.id ? ticketWithReply : t);
      saveTicketsState(finalTickets);

      // If drawer is still open, sync views
      setSelectedTicket(prev => prev?.id === selectedTicket.id ? ticketWithReply : prev);
    }, 2000);
  };

  return (
    <div className="space-y-6 text-slate-800 dark:text-slate-100 text-left relative">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-sans font-bold text-2xl text-slate-900 dark:text-white leading-tight">Müşteri Destek Sistemi</h2>
          <p className="font-sans text-sm text-slate-500">Teknik ekibimizle iletişime geçin, aktif hata bildirimlerini ve talepleri takip edin.</p>
        </div>
        <div>
          <button 
            onClick={() => setShowAddForm(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-sans font-semibold text-xs shadow-sm shadow-indigo-100 dark:shadow-none transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Yeni Talep Oluştur</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Support Tickets list */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850/50 flex justify-between items-center">
            <h3 className="font-sans font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-indigo-600" />
              <span>Destek Taleplerim ({tickets.length})</span>
            </h3>
            <span className="text-[10px] text-slate-400 font-bold">Canlı Takip Sistemi</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/20 dark:bg-slate-850/20 border-b border-slate-150 dark:border-slate-850 text-slate-450 font-sans font-bold text-xs uppercase tracking-wider">
                  <th className="px-6 py-3.5">Talep ID</th>
                  <th className="px-6 py-3.5">Konu</th>
                  <th className="px-6 py-3.5">Kategori</th>
                  <th className="px-6 py-3.5">Öncelik</th>
                  <th className="px-6 py-3.5">Tarih</th>
                  <th className="px-6 py-3.5">Durum</th>
                  <th className="px-6 py-3.5 text-right">Eylem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-sans text-xs">
                {tickets.map((t) => (
                  <tr 
                    key={t.id} 
                    onClick={() => setSelectedTicket(t)}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group cursor-pointer"
                  >
                    <td className="px-6 py-4 font-mono font-bold text-indigo-650 dark:text-indigo-400">{t.id}</td>
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-650 transition-colors">{t.subject}</p>
                      <p className="text-[10px] text-slate-400 truncate max-w-sm">{t.description}</p>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-550 dark:text-slate-350">{t.category}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        t.priority === 'Yüksek' 
                          ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/20' 
                          : t.priority === 'Orta'
                            ? 'bg-amber-50 text-amber-700 dark:bg-amber-955/20'
                            : 'bg-blue-50 text-blue-700 dark:bg-blue-955/20'
                      }`}>
                        {t.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400 font-medium">{t.date}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        t.status === 'Çözüldü' 
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-450' 
                          : t.status === 'Cevaplandı'
                            ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-450'
                            : 'bg-amber-50 text-amber-700 dark:bg-amber-955/20 dark:text-amber-450'
                      }`}>
                        {t.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <button 
                        onClick={() => setSelectedTicket(t)}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg text-slate-700 dark:text-slate-200 font-semibold cursor-pointer flex items-center justify-center gap-1.5 ml-auto text-[10px]"
                      >
                        <MessageSquare className="w-3 h-3" />
                        <span>Sohbeti Aç</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* CREATE TICKET MODAL */}
      {showAddForm && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4 transition-all animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-md shadow-2xl p-6 relative border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-sans font-bold text-base text-slate-900 dark:text-white">Yeni Destek Talebi</h3>
              <button 
                onClick={() => setShowAddForm(false)}
                className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-400 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateTicket} className="space-y-4 text-xs font-sans">
              <div className="space-y-1">
                <label className="block font-bold text-slate-400 uppercase tracking-wider text-[10px]">Talebin Konusu</label>
                <input
                  type="text"
                  required
                  placeholder="Sorunu kısaca özetleyin..."
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 px-3 py-2 rounded-lg text-xs outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block font-bold text-slate-400 uppercase tracking-wider text-[10px]">Kategori</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 px-2 py-2 rounded-lg text-xs outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900"
                  >
                    <option value="Teknik Sorun">Teknik Sorun</option>
                    <option value="Muhasebe/Fatura">Muhasebe / Finans</option>
                    <option value="Sevkiyat/Lojistik">Sevkiyat / Depo</option>
                    <option value="Diğer">Diğer Konular</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block font-bold text-slate-400 uppercase tracking-wider text-[10px]">Öncelik</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 px-2 py-2 rounded-lg text-xs outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900"
                  >
                    <option value="Düşük">Düşük</option>
                    <option value="Orta">Orta</option>
                    <option value="Yüksek">Yüksek</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="block font-bold text-slate-400 uppercase tracking-wider text-[10px]">Detaylı Açıklama</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Lütfen karşılaştığınız sorunu veya talebinizi detaylı olarak yazınız..."
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 px-3 py-2 rounded-lg text-xs outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 resize-none"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 py-2.5 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg font-bold bg-white"
                >
                  İptal Et
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold shadow-md shadow-indigo-100 dark:shadow-none cursor-pointer"
                >
                  Talebi İlet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SUPPORT MESSAGES DRAWER / FLYOUT */}
      {selectedTicket && (
        <>
          <div 
            onClick={() => setSelectedTicket(null)}
            className="fixed inset-0 bg-slate-950/20 backdrop-blur-xs z-45 transition-opacity"
          ></div>

          <div 
            id="supportChatPanel"
            className="fixed top-0 right-0 h-full w-[420px] bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl z-50 flex flex-col transform translate-x-0 transition-transform duration-300 text-left"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-150 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-850/40">
              <div>
                <span className="font-sans font-bold text-[10px] text-slate-400 uppercase tracking-widest block">Talep ID: {selectedTicket.id}</span>
                <h3 className="font-sans font-bold text-sm text-slate-900 dark:text-white mt-1.5 truncate max-w-[280px]" title={selectedTicket.subject}>
                  {selectedTicket.subject}
                </h3>
              </div>
              <button 
                onClick={() => setSelectedTicket(null)}
                className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full text-slate-400 hover:text-slate-250 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Chat Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50 dark:bg-slate-950/20">
              {/* Context Summary */}
              <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-150 dark:border-slate-800 space-y-2">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="font-bold text-slate-400 uppercase tracking-wider">{selectedTicket.category}</span>
                  <span className={`px-2 py-0.5 rounded-full font-bold ${
                    selectedTicket.priority === 'Yüksek' ? 'bg-rose-50 text-rose-700' : 'bg-slate-100 text-slate-650'
                  }`}>
                    {selectedTicket.priority} Öncelik
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-405 leading-relaxed italic">
                  "{selectedTicket.description}"
                </p>
              </div>

              {/* Message nodes */}
              <div className="space-y-4 pt-2">
                {selectedTicket.messages.map((msg, index) => {
                  const isUser = msg.sender === 'user';
                  return (
                    <div 
                      key={index} 
                      className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="text-[10px] font-bold text-slate-400">{msg.senderName}</span>
                        <span className="text-[8px] text-slate-400">• {msg.time}</span>
                      </div>
                      <div className={`p-3.5 rounded-2xl max-w-[85%] text-xs leading-relaxed ${
                        isUser 
                          ? 'bg-indigo-600 text-white rounded-tr-none' 
                          : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-150 dark:border-slate-800 rounded-tl-none'
                      }`}>
                        {msg.message}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Chat Send Input Box */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="relative flex items-center">
                <input
                  type="text"
                  required
                  placeholder="Mesajınızı yazın..."
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 pl-4 pr-12 py-3 rounded-xl text-xs outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900"
                />
                <button
                  type="submit"
                  className="absolute right-2 p-2 bg-indigo-600 hover:bg-indigo-755 text-white rounded-lg cursor-pointer transition-colors shadow-xs"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        </>
      )}
    </div>
  );
}
