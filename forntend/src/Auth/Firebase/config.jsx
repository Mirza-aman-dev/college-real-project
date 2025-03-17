import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore'
import { getAuth } from "firebase/auth";
import { getStorage } from 'firebase/storage'


const firebaseConfig = {
    apiKey: "AIzaSyCEr5MLEOeRE9Gp_gPQxxALpAQ9QDOkZyI",
    authDomain: "project-alpha-fc604.firebaseapp.com",
    projectId: "project-alpha-fc604",
    storageBucket: "project-alpha-fc604.firebasestorage.app",
    messagingSenderId: "12618655718",
    appId: "1:12618655718:web:c87569172ac619d7985827",
    measurementId: "G-2KWWWS2YDX"
};

const firebase = initializeApp(firebaseConfig);
export const auth = getAuth(firebase);