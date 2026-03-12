# 🔥 FlameChat

Gerçek zamanlı, çok odalı bir sohbet uygulaması. React, Tailwind CSS v4 ve Firebase ile geliştirildi.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react)
![Firebase](https://img.shields.io/badge/Firebase-Realtime_DB-FFCA28?style=flat&logo=firebase)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?style=flat&logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite)

---

## Ekran Görüntüsü

![](flamechat.gif)


---

## ✨ Özellikler

- 🔐 **Authentication** — Email/şifre ile kayıt ve giriş
- 💬 **Çok Odalı Chat** — Genel, Oyun, Müzik, Teknoloji, Rastgele odaları
- ⚡ **Gerçek Zamanlı** — Firebase Realtime Database ile anlık mesajlaşma
- 🗑️ **Mesaj Silme** — Kendi mesajlarını silebilirsin
- 😊 **Emoji Picker** — 20 emoji ile mesajlarını renklendirin
- 🟢 **Online Kullanıcılar** — Kim online görebilirsin
- 📱 **Responsive** — Mobil ve masaüstü uyumlu

---

## 🛠️ Teknolojiler

| Teknoloji | Kullanım |
|-----------|----------|
| React 19 | UI framework |
| Vite | Build tool |
| Tailwind CSS v4 | Styling |
| Firebase Auth | Kullanıcı girişi |
| Firebase Realtime DB | Mesajlar & presence |
| React Router v6 | Sayfa yönlendirme |
| Framer Motion | Animasyonlar |
| React Hot Toast | Bildirimler |

---

## 📁 Proje Yapısı

```
src/
├── components/
│   ├── AuthPage.jsx       # Giriş / kayıt ekranı
│   ├── ChatPage.jsx       # Ana chat ekranı
│   ├── Sidebar.jsx        # Oda listesi & online kullanıcılar
│   ├── MessageList.jsx    # Mesaj listesi
│   └── MessageInput.jsx   # Mesaj yazma alanı
├── context/
│   └── AuthContext.jsx    # Global auth state
├── hooks/
│   ├── useMessages.js     # Mesajları dinleme
│   └── usePresence.js     # Online/offline takibi
├── firebase/
│   └── config.js          # Firebase konfigürasyonu
├── routes/
│   ├── ProtectedRoute.jsx # Giriş gerektiren sayfalar
│   └── GuestRoute.jsx     # Sadece misafirler için
├── App.jsx
└── main.jsx
```

---

## 🚀 Kurulum

### 1. Repoyu klonla

```bash
git clone https://github.com/KULLANICI_ADIN/flamechat.git
cd flamechat
```

### 2. Paketleri yükle

```bash
npm install
```

### 3. Firebase projesi oluştur

1. [Firebase Console](https://console.firebase.google.com)'a git
2. Yeni proje oluştur
3. **Authentication** → Email/Password aktifleştir
4. **Realtime Database** → Test modunda oluştur
5. Web uygulaması ekle ve config bilgilerini kopyala

### 4. Firebase config'i güncelle

`src/firebase/config.js` dosyasını kendi bilgilerinle güncelle:

```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT-default-rtdb.firebaseio.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 5. Firebase Database Rules

Firebase Console → Realtime Database → Rules:

```json
{
  "rules": {
    "rooms": {
      "$roomId": {
        "messages": {
          ".read": "auth != null",
          ".write": "auth != null"
        }
      }
    },
    "presence": {
      ".read": "auth != null",
      "$uid": {
        ".write": "$uid === auth.uid"
      }
    }
  }
}
```

### 6. Geliştirme sunucusunu başlat

```bash
npm run dev
```

---

## 📦 Build

```bash
npm run build
```

---

## 🌐 Deploy (Vercel)

```bash
npm install -g vercel
vercel
```

---

## 📸 Ekran Görüntüleri

> Ekran görüntülerini buraya ekleyebilirsin.

---

## 📄 Lisans

MIT License
