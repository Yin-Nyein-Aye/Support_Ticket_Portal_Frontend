import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, MessageSquare, Info, Send, AlertCircle, Shield, User, Loader2 } from 'lucide-react';
import { useComments, useCreateComment } from '../../hooks/useComments';

const DetailAside = ({ ticket, onClose }) => {
  const [activeView, setActiveView] = useState('details'); // 'details' or 'chat'
  const [commentType, setCommentType] = useState('public'); // 'public' or 'internal'
  const [replyText, setReplyText] = useState("");
  const chatEndRef = useRef(null);

  // Fetch comments (Unified stream: Description + Replies)
  const { data: comments = [], isLoading } = useComments(ticket?.id);
  const createCommentMutation = useCreateComment();

  // Auto-scroll to bottom in Chat View
  useEffect(() => {
    if (activeView === 'chat') {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [activeView, comments]);

  if (!ticket) return null;

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!replyText.trim() || createCommentMutation.isPending) return;

    createCommentMutation.mutate({
      ticketId: ticket.id,
      comment: { 
        body: replyText, 
        visibility: commentType === 'internal' ? 'private' : 'public',
        author_id: 1 // Replace with actual logged-in user ID
      }
    }, {
      onSuccess: () => {
        setReplyText("");
        if (activeView === 'details') setActiveView('chat');
      }
    });
  };

  return (
    <aside className="fixed lg:relative inset-0 z-[100] lg:z-10 w-full lg:w-[450px] border-l border-slate-200 bg-white flex flex-col shadow-2xl lg:shadow-none">
      
      {/* Tab Switcher */}
      <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-30">
        <div className="flex items-center gap-2 w-full">
          <button onClick={onClose} className="p-2 bg-slate-50 hover:bg-slate-100 rounded-full lg:hidden">
            <ArrowLeft className="w-4 h-4 text-slate-600" />
          </button>
          
          <div className="flex bg-slate-100 p-1 rounded-xl w-full sm:w-auto">
            <button 
              onClick={() => setActiveView('details')}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 text-[11px] font-bold rounded-lg transition-all ${activeView === 'details' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
            >
              <Info className="w-3.5 h-3.5" /> Details
            </button>
            <button 
              onClick={() => setActiveView('chat')}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 text-[11px] font-bold rounded-lg transition-all ${activeView === 'chat' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
            >
              <MessageSquare className="w-3.5 h-3.5" /> Chat
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-slate-50/30">
        {activeView === 'details' ? (
          <div className="p-6 space-y-6 animate-in fade-in slide-in-from-right-4">
            <div>
              <h2 className="font-bold text-slate-900 text-lg leading-tight">{ticket.title}</h2>
              <p className="text-[11px] text-slate-500 mt-1 uppercase font-bold tracking-wider">
                {ticket.reference_number} · {ticket.organisation?.name || 'No Org'}
              </p>
            </div>

            {/* Quick Reply Form in Details */}
            <div className="pt-4 border-t border-slate-200 space-y-4">
              <div className="flex bg-slate-100 p-1 rounded-lg w-fit">
                <button onClick={() => setCommentType('public')} className={`px-4 py-1.5 text-[11px] font-bold rounded-md ${commentType === 'public' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}>Public Reply</button>
                <button onClick={() => setCommentType('internal')} className={`px-4 py-1.5 text-[11px] font-bold rounded-md ${commentType === 'internal' ? 'bg-amber-100 text-amber-700 shadow-sm' : 'text-slate-500'}`}>Internal Note</button>
              </div>
              
              <textarea 
                rows="4" 
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className={`w-full border rounded-2xl p-4 text-sm font-medium outline-none transition-all resize-none ${commentType === 'internal' ? 'bg-amber-50/50 border-amber-200' : 'bg-white border-slate-200 focus:ring-4 focus:ring-indigo-500/10'}`}
                placeholder={commentType === 'internal' ? "Internal staff note..." : "Reply to customer..."} 
              />
              
              <button 
                onClick={handleSendMessage}
                disabled={createCommentMutation.isPending || !replyText.trim()}
                className={`w-full py-3.5 font-bold rounded-xl text-sm flex items-center justify-center gap-2 transition-all active:scale-95 ${commentType === 'internal' ? 'bg-amber-600 text-white' : 'bg-black text-white hover:bg-slate-800'}`}
              >
                {createCommentMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : (commentType === 'internal' ? <Shield className="w-4 h-4" /> : <Send className="w-4 h-4" />)}
                {commentType === 'internal' ? 'Save Internal Note' : 'Send Public Reply'}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col h-full animate-in fade-in slide-in-from-left-4">
            <div className="flex-1 p-4 space-y-6">
              {isLoading ? (
                <div className="flex justify-center p-10"><Loader2 className="animate-spin text-slate-300" /></div>
              ) : (
                comments.map((m) => {
                  const isAgent = m.author?.role === 'agent' || m.visibility === 'private';
                  return (
                    <div key={m.id} className={`flex items-start gap-3 ${isAgent ? 'flex-row-reverse' : ''}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 shadow-sm ${isAgent ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
                        {(m.author?.name || "U").charAt(0).toUpperCase()}
                      </div>
                      <div className={`max-w-[85%] ${isAgent ? 'text-right' : ''}`}>
                        <div className={`flex items-center gap-2 mb-1 ${isAgent ? 'justify-end' : ''}`}>
                          {m.visibility === 'private' && <Shield className="w-3 h-3 text-amber-500" />}
                          <span className="text-[10px] font-bold text-slate-400 uppercase">{m.author?.name || 'User'}</span>
                          <span className="text-[9px] text-slate-300 uppercase">{m.created_at}</span>
                        </div>
                        <div className={`p-3.5 text-sm rounded-2xl shadow-sm ${
                          m.visibility === 'private'
                            ? 'bg-amber-50 border border-amber-100 text-amber-900 rounded-tr-none' 
                            : isAgent 
                              ? 'bg-indigo-600 text-white rounded-tr-none' 
                              : 'bg-white border border-slate-200 rounded-tl-none text-slate-700'
                        }`}>
                          {m.body}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Chat View Input Area */}
            <div className="p-4 bg-white border-t border-slate-100 sticky bottom-0">
              <form className="flex items-center gap-2" onSubmit={handleSendMessage}>
                <input 
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 transition-all" 
                  placeholder="Type your message..." 
                />
                <button 
                  type="submit"
                  disabled={createCommentMutation.isPending || !replyText.trim()}
                  className="p-3 bg-indigo-600 text-white rounded-xl shadow-lg hover:bg-indigo-700 disabled:opacity-50 transition-all"
                >
                  {createCommentMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

export default DetailAside;