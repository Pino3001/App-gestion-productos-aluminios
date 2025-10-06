// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC_HOXclOF-c25wdUFDVTzt6WdA-wgvdTs", // "current_key" de tu JSON
  authDomain: "aluminios-santarosa.firebaseapp.com", // Generado automáticamente
  projectId: "aluminios-santarosa", // "project_id" de tu JSON
  storageBucket: "aluminios-santarosa.firebasestorage.app", // "storage_bucket" de tu JSON
  messagingSenderId: "553395128223", // "project_number" de tu JSON
  appId: "1:553395128223:web:tu_app_id_web" // Opcional para SDK web
};

const app = initializeApp(firebaseConfig);
export const dbf = getFirestore(app);