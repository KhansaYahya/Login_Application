// firebase-config.js

import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { initializeApp } from "firebase/app";
const firebaseConfig = {
  apiKey: "AIzaSyAVdI0MjIGJhTO6HD161P5xkzYIVKe-HFk",
  authDomain: "login-app-b61f5.firebaseapp.com",
  projectId: "login-app-b61f5",
  storageBucket: "login-app-b61f5.firebasestorage.app",
  messagingSenderId: "299747692688",
  appId: "1:299747692688:web:4ec6e8c83d21ce31054815"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

