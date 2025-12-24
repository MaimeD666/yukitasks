import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBI76MuhpVKjiFxXnmfJghAQpEN2Fn_dlI",
  authDomain: "yukitasks.firebaseapp.com",
  projectId: "yukitasks",
  storageBucket: "yukitasks.firebasestorage.app",
  messagingSenderId: "316675921556",
  appId: "1:316675921556:web:9fcfb6764582f842294681"
};

// Инициализируем само приложение
const app = initializeApp(firebaseConfig);

// Экспортируем инструменты, чтобы юзать их в других файлах
export const auth = getAuth(app);
export const db = getFirestore(app);