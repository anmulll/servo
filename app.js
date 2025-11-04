// --- GANTI DENGAN KONFIGURASI FIREBASE ANDA ---
const firebaseConfig = {
  apiKey: "AIzaSyDa2Gl58trr8j2ipG_6gN9AQBwk6dbJ2hM",
  authDomain: "servo-bb29e.firebaseapp.com",
  databaseURL: "https://servo-bb29e-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "servo-bb29e",
  storageBucket: "servo-bb29e.firebasestorage.app",
  messagingSenderId: "371896790087",
  appId: "1:371896790087:web:337133a081d20281fdd562",
  measurementId: "G-5EDQD27D7B"
};
// ---------------------------------------------

// Inisialisasi Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

// Ambil elemen dari HTML
const slider = document.getElementById("servoSlider");
const posLabel = document.getElementById("servoPos");

// Fungsi untuk mengirim data ke Firebase
function updateServoPosition(pos) {
  console.log("Mengirim posisi:", pos);
  
  // Tulis data ke Firebase di path '/servo'
  database.ref('/servo').set({
    posisi: parseInt(pos) // ubah ke integer
  });
}

// Tambahkan event listener ke slider
slider.addEventListener('input', (e) => {
  const newPosition = e.target.value;
  
  // Update label di website
  posLabel.textContent = newPosition;
  
  // Kirim nilai baru ke Firebase
  updateServoPosition(newPosition);
});