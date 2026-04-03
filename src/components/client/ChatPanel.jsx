import React, { useEffect, useState, useRef } from 'react';
import { Send, ArrowLeft, Loader2, Lock, CornerDownRight, X, ChevronDown, ChevronRight, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { useComments, useCreateComment } from '../../hooks/useComment';

dayjs.extend(relativeTime);

// ─── Build tree from flat comment list ───────────────────────────────────────
function buildCommentTree(comments) {
  const map = {};
  const roots = [];
  comments.forEach(c => { map[c.id] = { ...c, children: [] }; });
  comments.forEach(c => {
    if (c.parent_id && map[c.parent_id]) {
      map[c.parent_id].children.push(map[c.id]);
    } else {
      roots.push(map[c.id]);
    }
  });
  return roots;
}

// ─── Inline reply input ──────────────────────────────────────────────────────
const InlineReplyBox = ({ replyingTo, onSend, onCancel, isPending, serverError }) => {
  const [text, setText] = useState('');
  const ref = useRef(null);
  useEffect(() => { ref.current?.focus(); }, []);

  const handleSend = () => {
    if (!text.trim() || isPending) return;
    onSend(text.trim());
    if (!serverError) setText('');
  };

  return (
    <div className={`mt-2 ml-10 rounded-xl border overflow-hidden shadow-sm transition-all duration-200 ${
      serverError ? 'border-red-200 bg-red-50/30' : 'border-indigo-200 bg-indigo-50/50'
    }`}>
      <div className={`flex items-center gap-1.5 px-3 py-1.5 border-b transition-colors ${
        serverError ? 'bg-red-100/80 border-red-200' : 'bg-indigo-100/80 border-indigo-200'
      }`}>
        <CornerDownRight className={`w-3 h-3 shrink-0 ${serverError ? 'text-red-400' : 'text-indigo-400'}`} />
        <span className={`text-[11px] font-semibold truncate flex-1 ${serverError ? 'text-red-700' : 'text-indigo-700'}`}>
          Replying to <span className="font-bold">{replyingTo?.author?.name || "User"}</span>
        </span>
        <button onClick={onCancel} className="p-0.5 rounded transition-colors hover:bg-white/50">
          <X className={`w-3.5 h-3.5 ${serverError ? 'text-red-400' : 'text-indigo-400'}`} />
        </button>
      </div>
      <div className="flex flex-col p-2 gap-2">
        <div className="flex items-end gap-2">
          <textarea
            ref={ref}
            rows="2"
            value={text}
            maxLength={150}
            onChange={e => setText(e.target.value)}
            className={`flex-1 bg-white rounded-lg py-2 px-3 text-sm outline-none border transition-all resize-none min-h-[40px] ${
              serverError ? 'border-red-300 focus:ring-2 focus:ring-red-400/20' : 'border-indigo-200 focus:ring-2 focus:ring-indigo-400/30'
            }`}
            placeholder="Write a reply…"
          />
          <button
            onClick={handleSend}
            disabled={isPending || !text.trim()}
            className={`p-2 rounded-lg text-white transition-all active:scale-90 mb-0.5 ${
              serverError ? 'bg-red-600 hover:bg-red-700' : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </div>
        <div className="flex justify-between items-center px-1">
          {serverError && (
            <span className="text-[10px] text-red-600 font-bold flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {serverError}
            </span>
          )}
          <span className={`text-[9px] font-black ml-auto ${text.length >= 150 ? 'text-red-500' : 'text-slate-400'}`}>
            {text.length}/150
          </span>
        </div>
      </div>
    </div>
  );
};

// ─── Single comment node ─────────────────────────────────────────────────────
const CommentNode = ({ comment, currentUserId, replyingToId, onReply, onSendReply, isClosed, isPending, serverErrors, depth = 0 }) => {
  const [collapsed, setCollapsed] = useState(false);
  const isMe = Number(comment.author_id) === Number(currentUserId);
  const authorName = comment.author?.name || "User";
  const hasReplies = comment.children?.length > 0;
  const isReplyingHere = replyingToId === comment.id;
  const indentPx = depth === 0 ? 0 : 20;

  return (
    <div style={{ marginLeft: `${indentPx}px` }} className="relative">
      {depth > 0 && <span className="absolute left-[-13px] top-0 bottom-0 w-px bg-slate-200" />}

      <div className="flex gap-2 group">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 border border-slate-100 mt-0.5
          ${isMe ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-700'}`}>
          {authorName.charAt(0).toUpperCase()}
        </div>

        <div className="flex-1 min-w-0">
          <div className={`px-3 py-2 rounded-[16px] shadow-sm transition-all ${isMe ? 'bg-indigo-50 border border-indigo-100' : 'bg-[#F0F2F5]'}`}>
            <span className="block text-[12px] font-bold text-slate-900 leading-tight">
              {authorName}{isMe ? ' (You)' : ''}
            </span>
            <p className="text-[13px] text-slate-800 leading-normal mt-0.5 whitespace-pre-wrap break-words">{comment.body}</p>
          </div>

          <div className="flex items-center gap-3 mt-1 ml-1">
            <span className="text-[11px] text-slate-400 font-medium">{dayjs(comment.updated_at).fromNow()}</span>
            {!isClosed && (
              <button onClick={() => onReply(isReplyingHere ? null : comment)} className="text-[11px] font-bold uppercase text-slate-400 hover:text-indigo-600 transition-colors">
                {isReplyingHere ? 'Cancel' : 'Reply'}
              </button>
            )}
            {hasReplies && (
              <button onClick={() => setCollapsed(!collapsed)} className="text-[11px] text-slate-400 font-bold uppercase flex items-center gap-0.5 hover:text-slate-600">
                {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                {collapsed ? `Show ${comment.children.length} replies` : 'Hide'}
              </button>
            )}
          </div>
        </div>
      </div>

      {isReplyingHere && !isClosed && (
        <InlineReplyBox 
          replyingTo={comment} 
          onSend={(text) => onSendReply(comment, text)} 
          onCancel={() => onReply(null)} 
          isPending={isPending}
          serverError={serverErrors?.body?.[0]} 
        />
      )}

      {!collapsed && hasReplies && (
        <div className="mt-3 space-y-3 pl-2 border-l border-slate-100 ml-4">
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
              serverErrors={serverErrors}
              depth={depth + 1} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

// ─── Main ChatPanel ───────────────────────────────────────────────────────────
const ChatPanel = ({ ticket, setIsMobileDetailOpen, isMobileDetailOpen, replyText, setReplyText, chatEndRef }) => {
  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const { data: comments = [], isLoading } = useComments(ticket?.id);
  const createCommentMutation = useCreateComment();
  const [replyingTo, setReplyingTo] = useState(null);

  const isClosed = (typeof ticket?.status === 'object' ? ticket.status?.name : ticket?.status)?.toLowerCase() === 'closed';
  
  // Extract Laravel Validation Errors
  const serverErrors = createCommentMutation.error?.response?.data?.errors;
  const topLevelError = replyingTo ? null : serverErrors?.body?.[0];

  const enriched = comments.filter(c => c.visibility !== 'private').map(c => ({
    ...c,
    parent_id: c.parent_comment_id || null, 
  }));

  const tree = buildCommentTree(enriched);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [comments.length]);
  useEffect(() => { 
    setReplyingTo(null); 
    createCommentMutation.reset();
  }, [ticket?.id]);

  if (!ticket) return (
    <div className="flex-1 flex items-center justify-center text-slate-400 font-medium bg-slate-50 text-center p-6 uppercase tracking-widest text-[10px]">
      Select a ticket to view conversation
    </div>
  );

  const handleSendReply = (parentComment, text) => {
    createCommentMutation.mutate({
      ticketId: ticket.id,
      comment: { body: text, visibility: 'public', author_id: currentUser.id, parent_comment_id: parentComment.id },
    }, { onSuccess: () => setReplyingTo(null) });
  };

  const handleSendTopLevel = (e) => {
    e?.preventDefault();
    if (!replyText.trim()) return;
    createCommentMutation.mutate({
      ticketId: ticket.id,
      comment: { body: replyText, visibility: 'public', author_id: currentUser.id, parent_comment_id: null },
    }, { onSuccess: () => setReplyText("") });
  };

  return (
    <div className={`fixed lg:relative inset-0 z-40 bg-white flex flex-col lg:w-1/2 flex-1 transition-all ${isMobileDetailOpen ? 'flex' : 'hidden lg:flex'}`}>
      
      {/* Header */}
      <div className="bg-white border-b border-slate-200 p-3 lg:p-4 flex items-center gap-3 sticky top-0 z-30 mt-16 lg:mt-0">
        <button onClick={() => setIsMobileDetailOpen(false)} className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1 min-w-0">
          <h2 className="font-black text-slate-900 text-xs lg:text-[14px] leading-tight truncate uppercase tracking-tight">{ticket.title}</h2>
          <p className="text-[9px] lg:text-[10px] text-slate-400 mt-0.5 font-black uppercase tracking-widest">{ticket.reference_number || `#${ticket.id}`}</p>
        </div>
      </div>

      {/* Thread area */}
      <div className="flex-1 overflow-y-auto py-4 bg-white scroll-smooth">
        {isLoading ? (
          <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 animate-spin text-indigo-500" /></div>
        ) : tree.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 opacity-40">
            <p className="text-slate-900 font-black text-[10px] uppercase tracking-[0.2em]">No messages yet</p>
          </div>
        ) : (
          <div className="px-4 space-y-4 max-w-4xl mx-auto">
            {tree.map(root => (
              <CommentNode 
                key={root.id} 
                comment={root} 
                currentUserId={currentUser.id} 
                replyingToId={replyingTo?.id} 
                onReply={setReplyingTo} 
                onSendReply={handleSendReply} 
                isClosed={isClosed} 
                isPending={createCommentMutation.isPending} 
                serverErrors={replyingTo?.id === root.id ? serverErrors : null}
                depth={0} 
              />
            ))}
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Bottom Bar */}
      <div className={`p-3 bg-white border-t border-slate-100 sticky bottom-0 z-20 pb-safe ${isClosed ? 'bg-slate-50' : ''}`}>
        <form className="max-w-4xl mx-auto flex flex-col gap-2" onSubmit={handleSendTopLevel}>
          
          <AnimatePresence>
            {topLevelError && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="flex items-center gap-1.5 text-red-600 bg-red-50 px-3 py-1.5 rounded-lg border border-red-100"
              >
                <AlertCircle className="w-3 h-3" />
                <span className="text-[10px] font-black uppercase tracking-tight">{topLevelError}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-end gap-2">
            <div className="flex-1 relative">
              <textarea
                rows="1"
                value={replyText}
                maxLength={150}
                onChange={e => setReplyText(e.target.value)}
                disabled={isClosed}
                className={`w-full rounded-xl py-3 px-4 pr-12 text-sm outline-none transition-all border resize-none min-h-[46px] max-h-[150px] font-medium ${
                  topLevelError 
                    ? 'border-red-300 bg-red-50/20 focus:ring-4 focus:ring-red-500/5' 
                    : 'border-slate-200 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-indigo-500/5'
                }`}
                placeholder={isClosed ? "Ticket is closed." : "Type your message..."}
              />
              <span className={`absolute right-3 bottom-3 text-[9px] font-black ${replyText.length >= 150 ? 'text-red-500' : 'text-slate-300'}`}>
                {replyText.length}/150
              </span>
            </div>
            <button
              type="submit"
              disabled={createCommentMutation.isPending || !replyText.trim() || isClosed}
              className={`p-3 rounded-xl mb-[7px] shadow-lg transition-all active:scale-95 text-white ${
                isClosed ? 'bg-slate-300' : 'bg-black hover:bg-slate-800 shadow-slate-200'
              }`}
            >
              {isClosed ? <Lock className="w-5 h-5" /> : createCommentMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatPanel;