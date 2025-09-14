// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBe3pf1Mmh19OJINOXZGnW_FxrbLhzUix8",
  authDomain: "aniugo-find-45b12.firebaseapp.com",
  projectId: "aniugo-find-45b12",
  storageBucket: "aniugo-find-45b12.appspot.com",
  messagingSenderId: "308535399874",
  appId: "1:308535399874:web:c75c0d68e4795549e8b25b",
  measurementId: "G-6DS8M8H6RC"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
