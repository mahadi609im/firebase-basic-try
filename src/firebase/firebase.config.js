// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyDsY5RKP161nC-dfCVKbFOvXnvmL59Swjk',
  authDomain: 'firebae-one-project.firebaseapp.com',
  projectId: 'firebae-one-project',
  storageBucket: 'firebae-one-project.firebasestorage.app',
  messagingSenderId: '544952267261',
  appId: '1:544952267261:web:37242a2e5cd313dab32994',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
