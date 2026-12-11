import React, { useEffect, useState } from 'react';
import { MessageSquare, Phone, Send, User } from 'lucide-react';
import { messagesApi } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function ChatPanel({ initialPeer = null, onMessagesRead }) {
  const { user } = useAuth();
  const [threads, setThreads] = useState([]);
  const [selectedPeer, setSelectedPeer] = useState(initialPeer);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [loadingThreads, setLoadingThreads] = useState(true);
  const [sending, setSending] = useState(false);

  const loadThreads = async () => {
    try {
      const res = await messagesApi.getThreads();
      setThreads(res.data);
      if (!selectedPeer && res.data.length > 0 && !initialPeer) {
        setSelectedPeer({
          peerId: res.data[0].peerId,
          peerName: res.data[0].peerName,
          peerRole: res.data[0].peerRole,
          peerBusinessName: res.data[0].peerBusinessName,
          peerLocation: res.data[0].peerLocation,
          peerPhone: res.data[0].peerPhone,
          cropId: res.data[0].lastCropId,
          cropName: res.data[0].lastCropName,
        });
      }
    } finally {
      setLoadingThreads(false);
    }
  };

  const loadConversation = async (peerId) => {
    if (!peerId) return;
    const res = await messagesApi.getConversation(peerId);
    setMessages(res.data);
    if (onMessagesRead) onMessagesRead();
    loadThreads();
  };

  useEffect(() => {
    loadThreads();
  }, []);

  useEffect(() => {
    if (initialPeer) {
      setSelectedPeer(initialPeer);
    }
  }, [initialPeer]);

  useEffect(() => {
    if (selectedPeer?.peerId) {
      loadConversation(selectedPeer.peerId);
    }
  }, [selectedPeer?.peerId]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!draft.trim() || !selectedPeer?.peerId) return;
    setSending(true);
    try {
      await messagesApi.send({
        receiverId: selectedPeer.peerId,
        cropId: selectedPeer.cropId || null,
        content: draft.trim(),
      });
      setDraft('');
      await loadConversation(selectedPeer.peerId);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-emerald-100 shadow-xs overflow-hidden grid md:grid-cols-3 min-h-[480px]">
      {/* Left: Threads List */}
      <div className="border-r border-slate-100 bg-slate-50/60 flex flex-col">
        <div className="p-4 border-b border-slate-100 bg-white">
          <h3 className="font-bold text-slate-900 flex items-center gap-2 text-sm">
            <MessageSquare className="w-4 h-4 text-[#1b6b2f]" />
            Direct Conversations
          </h3>
        </div>
        <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
          {initialPeer && !threads.some((t) => t.peerId === initialPeer.peerId) && (
            <button
              type="button"
              onClick={() => setSelectedPeer(initialPeer)}
              className="w-full text-left p-3.5 bg-emerald-50 border-l-4 border-[#1b6b2f] cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900">{initialPeer.peerName}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  New Chat
                </span>
              </div>
              {initialPeer.cropName && (
                <p className="text-xs text-emerald-700 font-medium mt-0.5">Re: {initialPeer.cropName}</p>
              )}
            </button>
          )}
          {loadingThreads ? (
            <div className="p-6 text-center text-xs text-slate-500">Loading messages...</div>
          ) : threads.length === 0 && !initialPeer ? (
            <div className="p-6 text-center text-xs text-slate-500">
              No conversations yet. Click "Contact Farmer" or "Chat with Buyer" on any listing or request to start talking directly!
            </div>
          ) : (
            threads.map((t) => {
              const active = selectedPeer?.peerId === t.peerId;
              return (
                <button
                  key={t.peerId}
                  type="button"
                  onClick={() => setSelectedPeer(t)}
                  className={`w-full text-left p-3.5 hover:bg-emerald-50/60 transition cursor-pointer ${
                    active ? 'bg-emerald-50 border-l-4 border-[#1b6b2f]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-slate-900 truncate">{t.peerName}</span>
                    {t.unreadCount > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-bold">
                        {t.unreadCount}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] font-semibold text-emerald-700 truncate">
                    {t.peerBusinessName || t.peerRole} • {t.peerLocation}
                  </p>
                  <p className="text-xs text-slate-500 truncate mt-1">{t.lastMessage}</p>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Right: Active Chat */}
      <div className="md:col-span-2 flex flex-col bg-white">
        {selectedPeer ? (
          <>
            <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between bg-emerald-50/40">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#1b6b2f] text-white flex items-center justify-center font-bold">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{selectedPeer.peerName}</h4>
                  <p className="text-xs text-slate-600">
                    {selectedPeer.peerBusinessName ? `${selectedPeer.peerBusinessName} • ` : ''}
                    {selectedPeer.peerLocation}
                  </p>
                </div>
              </div>
              {selectedPeer.peerPhone && (
                <a
                  href={`tel:${selectedPeer.peerPhone}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-emerald-200 text-xs font-bold text-[#1b5e20] hover:bg-emerald-50"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{selectedPeer.peerPhone}</span>
                </a>
              )}
            </div>

            <div className="flex-1 p-5 space-y-3 overflow-y-auto max-h-[360px] bg-[#f8fbf7]">
              {messages.length === 0 ? (
                <div className="text-center text-xs text-slate-500 py-10">
                  Start the direct conversation with {selectedPeer.peerName}. Negotiate quantities, harvest quality, and pickup times without any mediator!
                </div>
              ) : (
                messages.map((m) => {
                  const mine = m.senderId === user?.id;
                  return (
                    <div key={m.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm shadow-xs ${
                          mine
                            ? 'bg-[#1b6b2f] text-white rounded-br-sm'
                            : 'bg-white border border-emerald-100 text-slate-800 rounded-bl-sm'
                        }`}
                      >
                        {m.cropName && (
                          <div className={`text-[10px] font-bold mb-1 ${mine ? 'text-emerald-100' : 'text-emerald-700'}`}>
                            Re: {m.cropName}
                          </div>
                        )}
                        <p className="leading-relaxed">{m.content}</p>
                        <div className={`text-[10px] mt-1 ${mine ? 'text-emerald-100/80' : 'text-slate-400'}`}>
                          {new Date(m.createdAt).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <form onSubmit={handleSend} className="p-3.5 border-t border-slate-100 flex gap-2 bg-white">
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={`Write a message to ${selectedPeer.peerName}...`}
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
              />
              <button
                type="submit"
                disabled={sending || !draft.trim()}
                className="px-4 py-2.5 rounded-xl bg-[#1b6b2f] text-white text-sm font-bold hover:bg-[#145323] disabled:opacity-50 transition inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send</span>
              </button>
            </form>
          </>
        ) : (
          <div className="m-auto text-center p-8 text-slate-500 text-sm">
            Select a conversation to view messages.
          </div>
        )}
      </div>
    </div>
  );
}
