import { useEffect, useState } from "react";
import { ref, set, onValue, onDisconnect, serverTimestamp } from "firebase/database";
import { db } from "../firebase/config";

export const usePresence = (user) => {
  const [onlineUsers, setOnlineUsers] = useState([]);

  useEffect(() => {
    if (!user) return;

    const presRef = ref(db, `presence/${user.uid}`);
    set(presRef, {
      displayName: user.displayName || user.email.split("@")[0],
      online: true,
      lastSeen: serverTimestamp(),
    });
    onDisconnect(presRef).set({
      displayName: user.displayName || user.email.split("@")[0],
      online: false,
      lastSeen: serverTimestamp(),
    });

    const allRef = ref(db, "presence");
    onValue(allRef, (snap) => {
      const data = snap.val() || {};
      const list = Object.values(data).filter((u) => u.online);
      setOnlineUsers(list);
    });

    return () => {
      set(presRef, { online: false, lastSeen: serverTimestamp() });
    };
  }, [user]);

  return onlineUsers;
};