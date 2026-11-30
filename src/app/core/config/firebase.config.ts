import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBpokkpJrBBp-vKN1v1E6vCl8GWedzUUy8",
  authDomain: "vetcare-32483.firebaseapp.com",
  projectId: "vetcare-32483",
  storageBucket: "vetcare-32483.firebasestorage.app",
  messagingSenderId: "174129554398",
  appId: "1:174129554398:web:6b4c40f1f4125cac6ef34f"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);