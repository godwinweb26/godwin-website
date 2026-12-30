import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCspLWhCEkytmOvQYAXzq9PkmjhtqttE5E",
  authDomain: "godwin-website-c2ce0.firebaseapp.com",
  projectId: "godwin-website-c2ce0",
  appId: "1:269086429651:web:27071703c4d14ccc38df26"
};

export const auth = getAuth(initializeApp(firebaseConfig));
