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
const btn0 = document.getElementById("btn-0");
const btn90 = document.getElementById("btn-90");
const statusLabel = document.getElementById("status");

// Fungsi untuk mengirim data ke Firebase
function setServoPosition(pos) {
  console.log("Mengirim posisi:", pos);
  statusLabel.textContent = `Mengirim perintah ${pos}° ke Firebase...`;
  
  // Tulis data ke Firebase di path '/servo'
  database.ref('/servo').set({
    posisi: pos // Kita pakai 'posisi' agar ESP32 tidak perlu diubah
  })
  .then(() => {
    statusLabel.textContent = `Perintah ${pos}° berhasil dikirim!`;
  })
  .catch((error) => {
    statusLabel.textContent = `Error: ${error.message}`;
  });
}

// Tambahkan event listener ke tombol
btn0.addEventListener('click', () => {
  setServoPosition(0); // Kirim angka 0
});

btn90.addEventListener('click', () => {
  setServoPosition(90); // Kirim angka 90
});
