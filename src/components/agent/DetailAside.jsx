import React, { useState, useRef, useEffect } from 'react';
import { 
  ArrowLeft, MessageSquare, Info, Send, Shield, User, 
  Loader2, Lock, ChevronDown, AlertCircle, CornerDownRight, X, 
  ChevronRight 
} from 'lucide-react';
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { useComments, useCreateComment } from '../../hooks/useComment';
import { useAgents } from "../../hooks/useUsers";
import { useUpdateTicket, useAssignTicket } from "../../hooks/useTickets";

dayjs.extend(relativeTime);

// ─── HELPER: Build tree logic ───────────────────────────────────────────────
function buildCommentTree(comments) {
  const map = {};
  const roots = [];
  comments.forEach(c => { map[c.id] = { ...c, children: [] }; });
  comments.forEach(c => {
    const parentId = c.parent_comment_id || c.parent_id;
    if (parentId && map[parentId]) {
      map[parentId].children.push(map[c.id]);
    } else {
      roots.push(map[c.id]);
    }
  });
  return roots;
}

// ─── COMPONENT: Internal Note Reply Box (Amber Style) ──────────────────────
const InlineNoteReplyBox = ({ replyingTo, onSend, onCancel, isPending }) => {
  const [text, setText] = useState('');
  const ref = useRef(null);
  useEffect(() => { ref.current?.focus(); }, []);

  return (
    <div className="mt-2 ml-10 rounded-xl border border-amber-200 bg-amber-50/50 overflow-hidden shadow-sm animate-in fade-in slide-in-from-top-1">
      <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-100/80 border-b border-amber-200">
        <Shield className="w-3 h-3 text-amber-600 shrink-0" />
        <span className="text-[11px] font-semibold text-amber-800 truncate flex-1">
          Internal reply to <span className="font-bold">{replyingTo?.author?.name}</span>
        </span>
        <button onClick={onCancel} className="p-0.5 rounded text-amber-400 hover:text-amber-700 transition-colors">
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="flex items-end gap-2 p-2">
        <textarea
          ref={ref}
          rows="2"
          value={text}
          onChange={e => setText(e.target.value)}
          className="flex-1 bg-white rounded-lg py-2 px-3 text-sm outline-none border border-amber-200 focus:ring-2 focus:ring-amber-400/30 resize-none min-h-[40px]"
          placeholder="Write internal note..."
        />
        <button
          onClick={() => { onSend(text); setText(''); }}
          disabled={isPending || !text.trim()}
          className="p-2 rounded-lg bg-amber-600 text-white disabled:bg-slate-300"
        >
          {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};

// ─── COMPONENT: Public Chat Reply Box (Indigo Style) ────────────────────────
const InlineReplyBox = ({ replyingTo, onSend, onCancel, isPending }) => {
  const [text, setText] = useState('');
  const ref = useRef(null);
  useEffect(() => { ref.current?.focus(); }, []);

  return (
    <div className="mt-2 ml-10 rounded-xl border border-indigo-200 bg-indigo-50/50 overflow-hidden shadow-sm animate-in fade-in slide-in-from-top-1">
      <div className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-100/80 border-b border-indigo-200">
        <CornerDownRight className="w-3 h-3 text-indigo-400 shrink-0" />
        <span className="text-[11px] font-semibold text-indigo-700 truncate flex-1">
          Replying to <span className="font-bold">{replyingTo?.author?.name}</span>
        </span>
        <button onClick={onCancel} className="p-0.5 rounded text-indigo-400 hover:text-indigo-700 transition-colors">
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="flex items-end gap-2 p-2">
        <textarea
          ref={ref}
          rows="2"
          value={text}
          onChange={e => setText(e.target.value)}
          className="flex-1 bg-white rounded-lg py-2 px-3 text-sm outline-none border border-indigo-200 focus:ring-2 focus:ring-indigo-400/30 resize-none min-h-[40px]"
          placeholder="Write a reply..."
        />
        <button
          onClick={() => { onSend(text); setText(''); }}
          disabled={isPending || !text.trim()}
          className="p-2 rounded-lg bg-indigo-600 text-white disabled:bg-slate-300"
        >
          {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};

// ─── COMPONENT: Universal Comment Node ──────────────────────────────────────
const CommentNode = ({ comment, currentUserId, replyingToId, onReply, onSendReply, isClosed, isPending, depth = 0, isInternalView = false }) => {
  const [collapsed, setCollapsed] = useState(false);
  const isMe = Number(comment.author_id) === Number(currentUserId);
  const isReplyingHere = replyingToId === comment.id;

  const colorStyles = isInternalView 
    ? { 
        bg: isMe ? 'bg-white border-amber-100' : 'bg-amber-50/50 border-amber-100', 
        text: 'text-amber-900', 
        body: 'text-amber-950',
        btn: 'text-amber-600',
        icon: 'bg-amber-100 text-amber-600 border-amber-200'
      }
    : { 
        bg: isMe ? 'bg-white border-indigo-100' : 'bg-[#F0F2F5] border-transparent', 
        text: 'text-slate-900', 
        body: 'text-slate-800',
        btn: 'text-indigo-500',
        icon: isMe ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-700'
      };

  return (
    <div style={{ marginLeft: depth === 0 ? 0 : 20 }} className="relative">
      {depth > 0 && <span className="absolute left-[-13px] top-0 bottom-0 w-px bg-slate-200" />}
      <div className="flex gap-2 group">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold border shrink-0 ${colorStyles.icon}`}>
          {isInternalView ? <Shield className="w-3.5 h-3.5" /> : (comment.author?.name || 'U').charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <div className={`px-3 py-2 rounded-[18px] shadow-sm border ${colorStyles.bg}`}>
            <span className={`block text-[11px] font-black ${colorStyles.text}`}>{comment.author?.name}</span>
            <p className={`text-[13px] leading-normal mt-0.5 whitespace-pre-wrap break-words ${colorStyles.body}`}>{comment.body}</p>
          </div>
          <div className="flex items-center gap-3 mt-1 ml-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase">{dayjs(comment.updated_at).fromNow()}</span>
            {!isClosed && (
              <button onClick={() => onReply(isReplyingHere ? null : comment)} className={`text-[10px] font-black uppercase hover:underline ${colorStyles.btn}`}>
                {isReplyingHere ? 'Cancel' : 'Reply'}
              </button>
            )}
            {comment.children?.length > 0 && (
              <button onClick={() => setCollapsed(!collapsed)} className="text-[10px] text-slate-400 font-black uppercase flex items-center gap-0.5">
                {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                {collapsed ? 'Show' : 'Hide'}
              </button>
            )}
          </div>
        </div>
      </div>

      {isReplyingHere && !isClosed && (
        isInternalView 
          ? <InlineNoteReplyBox replyingTo={comment} onSend={(text) => onSendReply(comment, text)} onCancel={() => onReply(null)} isPending={isPending} />
          : <InlineReplyBox replyingTo={comment} onSend={(text) => onSendReply(comment, text)} onCancel={() => onReply(null)} isPending={isPending} />
      )}

      {!collapsed && comment.children?.length > 0 && (
        <div className="mt-3 space-y-3">
          {comment.children.map(child => (
            <CommentNode 
              key={child.id} 
              comment={child} 
              currentUserId={currentUserId} 
              replyingToId={replyingToId} 
              onReply={onReply} 
              onSendReply={onSendReply} 
              isClosed={isClosed} 
              isPending={isPending} 
              depth={depth + 1} 
              isInternalView={isInternalView}
            />
          ))}
        </div>
      )}
    </div>
  );
};

// ─── MAIN COMPONENT: DetailAside (Agent View) ───────────────────────────────
const DetailAside = ({ ticket, onClose }) => {
  const [activeView, setActiveView] = useState('details'); 
  const [commentType, setCommentType] = useState('public'); 
  const [replyText, setReplyText] = useState("");
  const [localAssignee, setLocalAssignee] = useState("");
  const [localPriority, setLocalPriority] = useState("");
  const [localStatus, setLocalStatus] = useState(""); 
  const [showError, setShowError] = useState(false);
  const [replyingTo, setReplyingTo] = useState(null);

  const chatEndRef = useRef(null);
  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");

  const { data: comments = [] } = useComments(ticket?.id);
  const { data: agentsResponse } = useAgents();
  const createCommentMutation = useCreateComment();
  const updateTicketMutation = useUpdateTicket();
  const assignMutation = useAssignTicket();

  const agents = agentsResponse?.data || agentsResponse || [];
  const isClosed = localStatus === 'closed';

  useEffect(() => {
    if (ticket) {
      setLocalAssignee(ticket.assigned_to || "");
      setLocalPriority(ticket.priority_id || "");
      setLocalStatus(ticket.status || "");
    }
  }, [ticket]);

  const publicTree = buildCommentTree(comments.filter(c => c.visibility !== 'private'));
  const internalTree = buildCommentTree(comments.filter(c => c.visibility === 'private'));

  const handleSendMessage = (e, parentComment = null) => {
    if (e?.preventDefault) e.preventDefault();
    const textToSend = parentComment && typeof e === 'string' ? e : replyText; 
    const isInternal = activeView === 'notes' || (activeView === 'details' && commentType === 'internal');

    if (!isInternal) {
        if (!localAssignee || !localPriority) {
            setShowError(true);
            setActiveView('details');
            return;
        }
    }

    if (!textToSend?.trim() || isClosed) return;
    setShowError(false);

    const payload = {
      priority_id: Number(localPriority),
      assigned_to: localAssignee,
      comment: textToSend,
      visibility: isInternal ? 'private' : 'public',
      parent_comment_id: parentComment?.id || null,
      author_id: currentUser.id
    };

    if (!ticket.first_response_at && !isInternal) {
      assignMutation.mutate({ id: ticket.id, data: payload }, {
        onSuccess: () => {
          setReplyText("");
          setReplyingTo(null);
          setActiveView('chat');
        }
      });
    } else {
      if (!isInternal) {
        updateTicketMutation.mutate({ 
          id: ticket.id, 
          updates: { assigned_to: localAssignee, priority_id: localPriority } 
        });
      }

      createCommentMutation.mutate({
        ticketId: ticket.id,
        comment: { 
          body: textToSend, 
          visibility: payload.visibility, 
          author_id: currentUser.id,
          parent_comment_id: payload.parent_comment_id
        }
      }, {
        onSuccess: () => {
          setReplyText("");
          setReplyingTo(null);
          if (activeView === 'details') setActiveView(isInternal ? 'notes' : 'chat');
        }
      });
    }
  };

  const handleStatusChange = (e) => {
    const newStatus = e.target.value;
    setLocalStatus(newStatus);
    setShowError(false);
    updateTicketMutation.mutate({ id: ticket.id, updates: { status: newStatus } });
  };

  const getSLAStyle = (status) => {
    const s = status?.toLowerCase();
    return s === 'breached' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100';
  };

  if (!ticket) return null;

  return (
   <aside className="h-full w-full border-l border-slate-200 bg-white flex flex-col overflow-hidden shadow-2xl lg:shadow-none">
      
      {/* Tabs Navigation */}
        <div className="px-4 py-3 bg-white/80 backdrop-blur-md sticky top-0 z-30">
          <button onClick={onClose} className="p-2 bg-slate-50 hover:bg-slate-100 rounded-full lg:hidden">
            <ArrowLeft className="w-4 h-4 text-slate-600" />
          </button>
          <div className="relative flex bg-slate-100 p-1 rounded-xl w-full">
            <div className={`absolute top-1 bottom-1 left-1 transition-all duration-300 ease-in-out rounded-lg shadow-sm w-[32%] ${activeView === 'details' ? 'translate-x-0 bg-white' : activeView === 'chat' ? 'translate-x-[104%] bg-white' : 'translate-x-[208%] bg-amber-600'}`} />
              <button onClick={() => setActiveView('details')} className={`relative z-10 flex-1 flex items-center justify-center gap-2 px-3 py-2 text-[10px] font-bold transition-colors duration-300 ${activeView === 'details' ? 'text-indigo-600' : 'text-slate-500'}`}>
                <Info className="w-3 h-3" /> Details
              </button>
              <button onClick={() => setActiveView('chat')} className={`relative z-10 flex-1 flex items-center justify-center gap-2 px-3 py-2 text-[10px] font-bold transition-colors duration-300 ${activeView === 'chat' ? 'text-indigo-600' : 'text-slate-500'}`}>
                <MessageSquare className="w-3 h-3" /> Chat
              </button>
              <button onClick={() => setActiveView('notes')} className={`relative z-10 flex-1 flex items-center justify-center gap-2 px-3 py-2 text-[10px] font-bold transition-colors duration-300 ${activeView === 'notes' ? 'text-white' : 'text-slate-500'}`}>
                <Shield className="w-3 h-3" /> Notes
              </button>
          </div>
        </div>

      {/* Header Info - Only visible in Details view */}
      {activeView === 'details' && (
        <div className="px-5 py-4 border-b border-slate-100 bg-white animate-in fade-in">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
               <h2 className="font-bold text-slate-900 text-[15px] leading-snug truncate">{ticket.title}</h2>
               <div className="flex items-center gap-2 mt-1.5">
                  <span className="text-[10px] font-black px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded uppercase tracking-tight border border-slate-200/50">{ticket.reference_number}</span>
                  {ticket.sla_status && <span className={`text-[10px] font-black px-1.5 py-0.5 rounded border uppercase tracking-tight ${getSLAStyle(ticket.sla_status)}`}>SLA: {ticket.sla_status}</span>}
               </div>
            </div>
            
            <div className="relative shrink-0">
              <select 
                value={localStatus} 
                onChange={handleStatusChange}
                className={`appearance-none pl-3 pr-8 py-1.5 rounded-lg border text-[11px] font-black uppercase outline-none transition-all cursor-pointer
                  ${localStatus === 'closed' ? 'bg-slate-900 border-slate-900 text-white' : 'bg-white text-indigo-600 border-indigo-200 hover:border-indigo-300'}`}
              >
                <option value="in_progress">Status</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
              <ChevronDown className={`absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 pointer-events-none ${localStatus === 'closed' ? 'text-white/70' : 'text-slate-400'}`} />
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto bg-slate-50/30">
        {/* INFO VIEW */}
        {activeView === 'details' && (
          <div className="p-5 space-y-6">
            {showError && (
              <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-100 rounded-xl animate-in fade-in slide-in-from-top-2">
                <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                <p className="text-[10px] font-bold text-red-600 uppercase">Set Assignee & Priority first</p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Assign Agent</label>
                <select 
                  value={localAssignee} 
                  onChange={(e) => { setLocalAssignee(e.target.value); setShowError(false); }} 
                  disabled={isClosed} 
                  className={`w-full bg-white border rounded-xl p-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-indigo-500/10 ${showError && !localAssignee ? 'border-red-500 ring-2 ring-red-500/10' : 'border-slate-200'}`}
                >
                  <option value="">Select Agent</option>
                  {agents.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Priority</label>
                <select 
                  value={localPriority} 
                  onChange={(e) => { setLocalPriority(e.target.value); setShowError(false); }} 
                  disabled={isClosed} 
                  className={`w-full bg-white border rounded-xl p-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-indigo-500/10 ${showError && !localPriority ? 'border-red-500 ring-2 ring-red-500/10' : 'border-slate-200'}`}
                >
                  <option value="">Select</option>
                  {[1, 2, 3, 4, 5].map(id => <option key={id} value={id}>{['Pending', 'Low', 'Normal', 'High', 'Critical'][id - 1]}</option>)}
                </select>
              </div>
            </div>

            <div className={`pt-5 border-t border-slate-200 ${isClosed ? 'opacity-50 pointer-events-none' : ''}`}>
              <div className="flex bg-slate-200/50 p-1 rounded-lg w-fit mb-3">
                <button onClick={() => setCommentType('public')} className={`px-3 py-1 text-[10px] font-black uppercase rounded ${commentType === 'public' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}>Public</button>
                <button onClick={() => setCommentType('internal')} className={`px-3 py-1 text-[10px] font-black uppercase rounded ${commentType === 'internal' ? 'bg-amber-500 text-white shadow-sm' : 'text-slate-500'}`}>Internal</button>
              </div>
              <textarea rows="4" value={replyText} onChange={(e) => setReplyText(e.target.value)} className="w-full border border-slate-200 rounded-2xl p-4 text-sm font-medium outline-none bg-white focus:ring-4 focus:ring-indigo-500/5 shadow-inner resize-none" placeholder={isClosed ? "Ticket is closed" : "Quick response..."} />
              <button onClick={handleSendMessage} disabled={isClosed || !replyText.trim()} className={`w-full mt-3 py-3.5 rounded-xl text-white font-bold text-sm flex items-center justify-center gap-2 transition-transform active:scale-95 ${commentType === 'internal' ? 'bg-amber-600' : 'bg-black'}`}>
                <Send className="w-3.5 h-3.5" /> {commentType === 'internal' ? 'Save Note' : 'Send Reply'}
              </button>
            </div>
          </div>
        )}

        {/* CHAT VIEW */}
        {activeView === 'chat' && (
          <div className="p-4 space-y-4">
            {publicTree.map(root => (
              <CommentNode key={root.id} comment={root} currentUserId={currentUser.id} replyingToId={replyingTo?.id} onReply={setReplyingTo} onSendReply={(p, t) => handleSendMessage(t, p)} isClosed={isClosed} isPending={createCommentMutation.isPending} depth={0} />
            ))}
            <div ref={chatEndRef} />
          </div>
        )}

        {/* NOTES VIEW */}
        {activeView === 'notes' && (
          <div className="p-4 space-y-4">
            {internalTree.length > 0 ? internalTree.map(root => (
              <CommentNode key={root.id} comment={root} currentUserId={currentUser.id} replyingToId={replyingTo?.id} onReply={setReplyingTo} onSendReply={(p, t) => handleSendMessage(t, p)} isClosed={isClosed} isPending={createCommentMutation.isPending} depth={0} isInternalView={true} />
            )) : (
              <p className="text-center text-[11px] font-bold text-slate-400 uppercase mt-10">No internal notes</p>
            )}
            <div ref={chatEndRef} />
          </div>
        )}
      </div>

      {/* Floating Bottom Input */}
      {activeView !== 'details' && (
        <div className={`p-4 bg-white/80 backdrop-blur-md border-t border-slate-100 ${isClosed ? 'opacity-80 pointer-events-none' : ''}`}>
          <form className="flex items-center gap-2" onSubmit={handleSendMessage}>
            <input 
              value={replyText} 
              onChange={(e) => setReplyText(e.target.value)} 
              disabled={isClosed}
              className={`flex-1 rounded-xl py-3 px-4 text-sm outline-none border transition-all ${activeView === 'notes' ? 'bg-amber-50/50 border-amber-100 focus:ring-amber-500/10' : 'bg-slate-50 border-slate-200 focus:ring-indigo-500/10'}`} 
              placeholder={isClosed ? "Ticket closed" : activeView === 'notes' ? "Private note..." : "Type a reply..."} 
            />
            <button type="submit" disabled={isClosed || !replyText.trim()} className={`p-3 rounded-xl text-white shadow-lg transition-transform active:scale-90 ${activeView === 'notes' ? 'bg-amber-600 shadow-amber-200' : 'bg-indigo-600 shadow-indigo-200'}`}>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </aside>
  );
};

export default DetailAside;