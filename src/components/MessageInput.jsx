import { useState, useRef } from "react";
import { ref, push, serverTimestamp } from "firebase/database";
import { db } from "../firebase/config";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

const EMOJIS = ["😀","😂","😍","🔥","👍","❤️","😎","🤔","😭","🎉","💯","🙏","😅","🤣","✨","💪","😊","🥳","😴","🤯"];

const MessageInput = ({ room, user }) => {
  const [text, setText] = useState("");
  const [emojiOpen, setEmojiOpen] = useState(false);
  const textareaRef = useRef(null);

  const handleSend = async () => {
    const trimmed = text.trim();
    if (!trimmed || !user) return;
    setText("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
    try {
      await push(ref(db, `rooms/${room}/messages`), {
        text: trimmed,
        uid: user.uid,
        displayName: user.displayName || user.email.split("@")[0],
        timestamp: serverTimestamp(),
      });
    } catch {
      toast.error("Mesaj gönderilemedi");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = (e) => {
    setText(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
  };

  const insertEmoji = (emoji) => {
    setText((prev) => prev + emoji);
    setEmojiOpen(false);
    textareaRef.current?.focus();
  };

  return (
    <div className="px-4 py-3 bg-zinc-900 border-t border-zinc-800 flex-shrink-0">
      <div className="flex items-end gap-2">

        {/* Emoji Button */}
        <div className="relative flex-shrink-0">
          <button
            onClick={() => setEmojiOpen((prev) => !prev)}
            className="w-10 h-10 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 hover:border-orange-500 rounded-xl flex items-center justify-center text-lg transition-all cursor-pointer"
          >
            😊
          </button>

          {/* Emoji Picker */}
          <AnimatePresence>
            {emojiOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute bottom-12 left-0 bg-zinc-900 border border-zinc-700 rounded-2xl p-2.5 grid grid-cols-5 gap-1 shadow-2xl z-10 w-52"
              >
                {EMOJIS.map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => insertEmoji(emoji)}
                    className="text-xl p-1.5 rounded-lg hover:bg-zinc-700 transition-colors cursor-pointer"
                  >
                    {emoji}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={text}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          placeholder="Mesaj yaz... (Enter gönderir)"
          rows={1}
          className="flex-1 bg-zinc-800 border border-zinc-700 focus:border-orange-500 rounded-xl px-4 py-2.5 text-white placeholder-zinc-500 text-sm outline-none resize-none leading-relaxed transition-colors min-h-[40px] max-h-[120px]"
        />

        {/* Send Button */}
        <button
          onClick={handleSend}
          disabled={!text.trim()}
          className="w-10 h-10 bg-orange-500 hover:bg-orange-400 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl flex items-center justify-center transition-all cursor-pointer flex-shrink-0"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>

      </div>

      {/* Hint */}
      <p className="text-xs text-zinc-600 mt-1.5 px-1">
        Enter gönderir · Shift+Enter yeni satır
      </p>
    </div>
  );
};

export default MessageInput;