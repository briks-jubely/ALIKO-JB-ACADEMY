import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: 'AIzaSyBHTKaSM8sRDIebmY1T-EBHzSGekFvLuzg',
  authDomain: 'project-cc863438-5dee-42c6-b3e.firebaseapp.com',
  projectId: 'project-cc863438-5dee-42c6-b3e',
  storageBucket: 'project-cc863438-5dee-42c6-b3e.firebasestorage.app',
  messagingSenderId: '380146817660',
  appId: '1:380146817660:web:09c084c9c00f6655e907f9',
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
