importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js');

// === 1. SUNTIK LOGIK AKTIF SERTA-MERTA (Wajib untuk mengelakkan ralat "no active SW") ===
self.addEventListener('install', (event) => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(self.clients.claim());
});

firebase.initializeApp({
    apiKey: "AIzaSyB3Gv5yCq2gijw_HZ_FKyp73n9IarYLMqE",
    authDomain: "kehadiran-ikm-besut.firebaseapp.com",
    projectId: "kehadiran-ikm-besut",
    messagingSenderId: "366699628333",
    appId: "1:366699628333:web:b1a48f57da6814164535a4" // App ID sebenar anda telah dimasukkan
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
    const notificationTitle = payload.notification.title || "TVETMARA Notification";
    const notificationOptions = {
        body: payload.notification.body,
        icon: 'logotvet.png',
        badge: 'logotvet.png'
    };
    self.registration.showNotification(notificationTitle, notificationOptions);
});