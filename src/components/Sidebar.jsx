import { motion, AnimatePresence } from "framer-motion";

const getHue = (str) => {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = str.charCodeAt(i) + ((h << 5) - h);
  return Math.abs(h) % 360;
};

const Sidebar = ({ rooms, currentRoom, onRoomChange, onlineUsers, isOpen }) => {
  return (
    <>
      {/* Desktop */}
      <aside className="hidden md:flex w-56 bg-zinc-900 border-r border-zinc-800 flex-col flex-shrink-0">
        <SidebarContent
          rooms={rooms}
          currentRoom={currentRoom}
          onRoomChange={onRoomChange}
          onlineUsers={onlineUsers}
        />
      </aside>

      {/* Mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ x: -240 }}
            animate={{ x: 0 }}
            exit={{ x: -240 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed left-0 top-0 bottom-0 w-56 bg-zinc-900 border-r border-zinc-800 flex flex-col z-50 md:hidden"
          >
            <SidebarContent
              rooms={rooms}
              currentRoom={currentRoom}
              onRoomChange={onRoomChange}
              onlineUsers={onlineUsers}
            />
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};

const SidebarContent = ({ rooms, currentRoom, onRoomChange, onlineUsers }) => {
  return (
    <div className="flex flex-col h-full overflow-hidden">

      {/* Logo */}
      <div className="px-5 py-4 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-gradient-to-br from-orange-500 to-orange-400 rounded-lg flex items-center justify-center text-sm">
            🔥
          </div>
          <span className="font-mono font-bold text-orange-500 text-base tracking-tight">
            FlameChat
          </span>
        </div>
      </div>

      {/* Rooms */}
      <div className="px-2 pt-4 pb-2">
        <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 px-3 mb-2">
          Odalar
        </p>
        <div className="flex flex-col gap-0.5">
          {rooms.map((room) => (
            <button
              key={room.id}
              onClick={() => onRoomChange(room.id)}
              className={`flex items-center gap-2.5 w-full px-3 py-2 rounded-lg text-sm transition-all cursor-pointer text-left
                ${currentRoom === room.id
                  ? "bg-orange-500/10 text-orange-400 border-l-2 border-orange-500"
                  : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
                }`}
            >
              <span>{room.icon}</span>
              <span className="font-mono">{room.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mx-4 my-2 h-px bg-zinc-800" />

      {/* Online Users */}
      <div className="flex-1 overflow-y-auto px-2 pb-4">
        <div className="flex items-center justify-between px-3 mb-2">
          <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">
            Online
          </p>
          <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full">
            {onlineUsers.length}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          {onlineUsers.map((u, i) => {
            const hue = getHue(u.displayName || "x");
            return (
              <div key={i} className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg hover:bg-zinc-800 transition-colors">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white font-mono flex-shrink-0"
                  style={{ background: `hsl(${hue}, 55%, 40%)` }}
                >
                  {(u.displayName || "?").charAt(0).toUpperCase()}
                </div>
                <span className="text-sm text-zinc-300 truncate flex-1">{u.displayName}</span>
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};

export default Sidebar;