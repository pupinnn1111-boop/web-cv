const form = document.getElementById('nameForm');
const nameInput = document.getElementById('nameInput');
const displayDiv = document.getElementById('displayName');
const deleteButton = document.getElementById('deleteButton');

// Daftar kodam fiktif
const kodamList = [
  "Kodam tuyul gondrong",
  "Kodam pocong balap",
  "Kodam kambing keseleo",
  "Kodam macan meriang",
  "Kodam sapi buncit",
  "Kodam Gajah kurus",
  "Kodam semut bagol",
  "Kodam mermaid darat"
];

form.addEventListener('submit', function(event) {
  event.preventDefault();
  const name = nameInput.value.trim();

  if (name) {
    const kodam = getKodam(name);
    displayDiv.textContent = `Halo ${name}, kodammu adalah: ${kodam}`;
    deleteButton.style.display = 'block';
    nameInput.value = '';
  }``
});

deleteButton.addEventListener('click', function() {
  displayDiv.textContent = '';
  deleteButton.style.display = 'none';
});

// Fungsi meramal kodam berdasarkan nama
function getKodam(name) {
  // Ambil kode unik berdasarkan jumlah karakter dan charCode
  const total = Array.from(name).reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const index = total % kodamList.length;
  return kodamList[index];
}