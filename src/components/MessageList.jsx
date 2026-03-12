import { useEffect, useRef } from "react";
import { remove, ref } from "firebase/database";
import { db } from "../firebase/config";
import { useMessages } from "../hooks/useMessages";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
const getHue = (str) => {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = str.charCodeAt(i) + ((h << 5) - h);
  return Math.abs(h) % 360;
};
const MessageList = ({ room, currentUser }) => {
  const messages = useMessages(room);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleDelete = async (msgId) => {
    if (!window.confirm("bu mesajı silmek istiyor musun?")) return;
    try {
      await remove(ref(db, `rooms/${room}/messages/${msgId}`));
      toast.success("Mesaj Silindi");
    } catch (error) {
      toast.error("Silinemedi");
    }
  };

  const formatTime = (ts) => {
    if (!ts) return "";
    return new Date(ts).toLocaleTimeString("tr-TR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDate = (ts) => {
    if (!ts) return "";
    return new Date(ts).toLocaleDateString("tr-TR");
  };

  if (messages.length === 0) {
    return (
        <div className="flex-1 flex flex-col items-center justify-center gap-2 text-zinc-600">
            <span className="text-4xl">🔥</span>
            <p className="text-sm">Bu odada henüz mesaj yok</p>
            <p className="text-xs">İlk mesajı sen gönder!</p>
        </div>
    )
  }

  let lastDate = ""
  return <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-1 scroll-smooth">
    <AnimatePresence initial={false}>
       {messages.map((msg, idx) => {
        const isOwn = msg.uid === currentUser?.uid
        const date  = formatDate(msg.timestamp)
        const showDate = date && date !== lastDate
        if (showDate) lastDate = date

        const prevMsg = idx > 0 ? messages[idx - 1] : null
        const isSameUser = prevMsg && prevMsg.uid === msg.uid
        const hue = getHue(msg.uid)

        return(
              <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {/* Date Divider */}
              {showDate && (
                <div className="flex items-center gap-3 my-4">
                    <div className="flex-1 h-px bg-zinc-800"/>
                       <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                    {date}
                  </span>
                  <div className="flex-1 h-px bg-zinc-800" />
                       
                    
                </div>
              )}

              {/* Message Row */}
              <div className={` flex items-end gap-2 group ${isOwn ? "flex-row-reverse" : ""}  ${isSameUser ? "mt-0.5" : "mt-3"}`}>

                {/* Avatar */}
                {!isOwn && (
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white font-mono flex-shrink-0 ${isSameUser ? "invisible" : ""}`} style={{ background: `hsl(${hue}, 60%, 40%)` }}>
                         {(msg.displayName || "?").charAt(0).toUpperCase()}
                    </div>
                )}

                {/* Bubble */}
                <div className={`max-w-[70%] ${isOwn ? "items-end" : "items-start"} flex flex-col`}>
                   {!isOwn && !isSameUser && (
                    <span className="text-xs font-semibold text-orange-400 font-mono mb-1 px-1">
                      {msg.displayName}
                    </span>
                  )}
                  <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed break-words ${isOwn ? "bg-orange-500 text-white rounded-br-sm" : "bg-zinc-800 text-zinc-100 rounded-bl-sm border border-zinc-700"}`}>
                   {msg.text}
                  </div>
                  <div className={`flex items-center gap-2 mt-1 px-1 ${isOwn ? "flex-row-reverse" : ""}`}>
                    <span className="text-xs text-zinc-600">{formatTime(msg.timestamp)}</span>
                    {isOwn && (
                        <button onClick={() => handleDelete(msg.id)} className="text-xs text-zinc-700 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 cursor-pointer">sil</button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
        )
       })} 
    </AnimatePresence>
    <div ref={bottomRef}/>
  </div>;
};

export default MessageList;
