import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBdZrjFvvYNgc6ly1OTidlLIB58iRuU3WI",
  authDomain: "flamechat-d9b2f.firebaseapp.com",
  databaseURL: "https://flamechat-d9b2f-default-rtdb.firebaseio.com",
  projectId: "flamechat-d9b2f",
  storageBucket: "flamechat-d9b2f.firebasestorage.app",
  messagingSenderId: "738558511536",
  appId: "1:738558511536:web:198849ad8ec29ab32fae75"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);