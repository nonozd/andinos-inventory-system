// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyC5lNiZ19NwOsQR6jemDZHm3EHxGm8d0Ic",
  authDomain: "andinos-inventory-pro.firebaseapp.com",
  projectId: "andinos-inventory-pro",
  storageBucket: "andinos-inventory-pro.firebasestorage.app",
  messagingSenderId: "107506122300",
  appId: "1:107506122300:web:347051b46312cf03a20d39"
};

// Inicializar Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();