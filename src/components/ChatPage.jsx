import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { usePresence } from "../hooks/usePresence";
import Sidebar from "./Sidebar";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

const ROOMS = [
  { id: "genel",     label: "# genel",     icon: "💬" },
  { id: "oyun",      label: "# oyun",      icon: "🎮" },
  { id: "muzik",     label: "# müzik",     icon: "🎵" },
  { id: "teknoloji", label: "# teknoloji", icon: "💻" },
  { id: "rastgele",  label: "# rastgele",  icon: "🎲" },
];

const ChatPage = () => {
  const { user } = useAuth();
  const [currentRoom, setCurrentRoom] = useState("genel");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const onlineUsers = usePresence(user);

  const handleLogout = async () => {
    await signOut(auth);
    toast.success("Çıkış yapıldı!");
  };

  const currentRoomData = ROOMS.find((r) => r.id === currentRoom);

  return (
    <div className="h-screen bg-zinc-950 flex overflow-hidden">

      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <Sidebar
        rooms={ROOMS}
        currentRoom={currentRoom}
        onRoomChange={(id) => { setCurrentRoom(id); setSidebarOpen(false); }}
        onlineUsers={onlineUsers}
        isOpen={sidebarOpen}
      />

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Topbar */}
        <div className="flex items-center gap-3 px-4 py-3 bg-zinc-900 border-b border-zinc-800 flex-shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            ☰
          </button>

          <div className="flex-1">
            <span className="font-mono text-sm text-zinc-400">
              {currentRoomData?.icon} {currentRoomData?.label}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-500 to-orange-400 flex items-center justify-center text-xs font-bold font-mono text-white">
                {(user?.displayName || user?.email || "?").charAt(0).toUpperCase()}
              </div>
              <span className="text-sm text-zinc-400 hidden sm:block">
                {user?.displayName || user?.email}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 text-xs border border-zinc-700 hover:border-orange-500 hover:text-orange-500 text-zinc-400 rounded-lg transition-colors cursor-pointer"
            >
              Çıkış
            </button>
          </div>
        </div>

        {/* Messages */}
        <MessageList room={currentRoom} currentUser={user} />

        {/* Input */}
        <MessageInput room={currentRoom} user={user} />
      </div>
    </div>
  );
};

export default ChatPage;