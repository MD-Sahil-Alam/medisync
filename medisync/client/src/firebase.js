import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, updateProfile } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCql6csBL86hRYYsMeFV_nsTPOg75r7N10",
  authDomain: "medisync-3b253.firebaseapp.com",
  projectId: "medisync-3b253",
  storageBucket: "medisync-3b253.appspot.com", 
  messagingSenderId: "860975688845",
  appId: "1:860975688845:web:b50ae4b627c95d6c2cc6c4",
  measurementId: "G-FKRX5LXL9Q"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export { updateProfile };
