import { useEffect, useState } from "react";
import { ref, query, limitToLast, onValue, off } from "firebase/database";
import { db } from "../firebase/config";

export const useMessages = (room) => {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const msgsRef = query(ref(db, `rooms/${room}/messages`), limitToLast(100));
    onValue(msgsRef, (snap) => {
      const data = snap.val() || {};
      const list = Object.entries(data)
        .map(([msgId, msg]) => ({ id: msgId, ...msg }))
        .sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0));
      setMessages(list);
    });
    return () => off(msgsRef);
  }, [room]);

  return messages;
};