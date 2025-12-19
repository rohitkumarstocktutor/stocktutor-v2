
import { initializeApp } from "firebase/app";
import { getMessaging, onMessage } from "firebase/messaging";

// Your Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCF9xfedfO06RdUh-abya1lsvESOcMROfc",
    authDomain: "www.stocktutor.com",
    projectId: "combine-570c7",
    storageBucket: "combine-570c7.appspot.com",
    messagingSenderId: "254920993384",
    appId: "1:254920993384:web:05e073b46bd9e30a0229dd",
    measurementId: "G-LVTF3SJHGR"
};

let messaging: any;

if (typeof window !== "undefined") {
  // Initialize Firebase only if we are in a browser environment
  const app = initializeApp(firebaseConfig);
  messaging = getMessaging(app);
  
  // Handle foreground messages
  onMessage(messaging, (payload) => {
    console.log("Message received. ", payload);
    // Handle the message, show notification, etc.
  });
}

export { messaging };
