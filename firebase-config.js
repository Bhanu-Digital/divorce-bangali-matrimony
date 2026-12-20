import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "তAIzaSyDzuPa-wXpk6aFl02DtUFlokpF2TSW_4bI",
  authDomain: "divorce-bangali-matrimony.firebaseapp.com",
  projectId: "divorce-bangali-matrimony",
  storageBucket: "divorce-bangali-matrimony.firebasestorage.app",
  messagingSenderId: "286707630184",
  appId: "1:286707630184:web:6c9747c0f1b944bfe6fbdd"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
