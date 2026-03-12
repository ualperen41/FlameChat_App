import { useState } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../firebase/config";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

const AuthPage = () => {
  const [tab, setTab] = useState("login");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return toast.error("Email ve şifre girin");
    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, form.email, form.password);
      toast.success("Hoş geldin! 🔥");
    } catch (err) {
      toast.error(getErrorMsg(err.code));
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return toast.error("Tüm alanları doldurun");
    if (form.password.length < 6) return toast.error("Şifre en az 6 karakter olmalı");
    try {
      setLoading(true);
      const cred = await createUserWithEmailAndPassword(auth, form.email, form.password);
      await updateProfile(cred.user, { displayName: form.name });
      toast.success("Hesap oluşturuldu! 🎉");
    } catch (err) {
      toast.error(getErrorMsg(err.code));
    } finally {
      setLoading(false);
    }
  };

  const getErrorMsg = (code) => {
    const map = {
      "auth/email-already-in-use": "Bu email zaten kullanılıyor",
      "auth/invalid-email": "Geçersiz email adresi",
      "auth/weak-password": "Şifre çok zayıf",
      "auth/invalid-credential": "Email veya şifre hatalı",
    };
    return map[code] || "Bir hata oluştu";
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="px-8 pt-8 pb-6 text-center border-b border-zinc-800">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="w-9 h-9 bg-gradient-to-br from-orange-500 to-orange-400 rounded-xl flex items-center justify-center text-xl">
              🔥
            </div>
            <h1 className="font-mono text-2xl font-bold text-orange-500 tracking-tight">
              FlameChat
            </h1>
          </div>
          <p className="text-zinc-500 text-sm">Firebase Realtime Chat</p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-zinc-800">
          {["login", "register"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-4 text-sm font-medium transition-colors relative cursor-pointer
                ${tab === t ? "text-white" : "text-zinc-500 hover:text-zinc-300"}`}
            >
              {t === "login" ? "Giriş Yap" : "Kayıt Ol"}
              {tab === t && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500"
                />
              )}
            </button>
          ))}
        </div>

        {/* Form */}
        <AnimatePresence mode="wait">
          <motion.form
            key={tab}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.2 }}
            onSubmit={tab === "login" ? handleLogin : handleRegister}
            className="p-8 flex flex-col gap-4"
          >
            {tab === "register" && (
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500">İsim</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Adın Soyadın"
                  className="bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white placeholder-zinc-600 outline-none focus:border-orange-500 transition-colors text-sm"
                />
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Email</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="ornek@email.com"
                className="bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white placeholder-zinc-600 outline-none focus:border-orange-500 transition-colors text-sm"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Şifre</label>
              <input
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white placeholder-zinc-600 outline-none focus:border-orange-500 transition-colors text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-3 bg-orange-500 hover:bg-orange-400 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl text-white font-mono font-bold text-sm tracking-wider transition-colors cursor-pointer"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Yükleniyor...
                </span>
              ) : tab === "login" ? "GİRİŞ YAP" : "HESAP OLUŞTUR"}
            </button>
          </motion.form>
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default AuthPage;