// =======================================================================
// CONFIGURACIÓN DE FIREBASE - GANTEL
// Usa el MISMO proyecto de Firebase que la otra tienda (se recicla la cuenta).
// Si en algún momento cambiás de proyecto, es acá el único lugar a editar.
// =======================================================================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import {
  getFirestore, collection, addDoc, onSnapshot, deleteDoc, doc, updateDoc, serverTimestamp,
  query, where
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC7n2DKu5a-OBpmMPr2FBMZ4iQAuAO_m9Y",
  authDomain: "cinemapergamino123.firebaseapp.com",
  databaseURL: "https://cinemapergamino123-default-rtdb.firebaseio.com",
  projectId: "cinemapergamino123",
  storageBucket: "cinemapergamino123.firebasestorage.app",
  messagingSenderId: "658686898399",
  appId: "1:658686898399:web:08c278dfa01bb0c478b96a"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db, collection, addDoc, onSnapshot, deleteDoc, doc, updateDoc, serverTimestamp, query, where };
