importScripts("https://www.gstatic.com/firebasejs/8.10.0/firebase-app.js");
importScripts("https://www.gstatic.com/firebasejs/8.10.0/firebase-messaging.js");

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAx_lPHGUStKQLmt5o7DEIJtimlO4RE3_Y",
  authDomain: "stockpush-e4ffa.firebaseapp.com",
  projectId: "stockpush-e4ffa",
  storageBucket: "stockpush-e4ffa.appspot.com",
  messagingSenderId: "572808620448",
  appId: "1:572808620448:web:25e13ea6d922246b025cc5",
  measurementId: "G-S20PTL86NE"
};

// Initialize Firebase in service worker
firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

// Handle background messages
messaging.onBackgroundMessage((payload) => {
  console.log("[firebase-messaging-sw.js] Received background message ", payload);
  
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: payload.notification.image,
  };

  if (payload.notification) {
    self.registration.showNotification(notificationTitle, notificationOptions).catch(err => {
      console.error("Error showing notification:", err);
    });
  } else {
    console.error("No notification object in payload.");
  }
});
