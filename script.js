// =========================================================
// MÚSICA: escolha um arquivo de áudio do seu computador.
// O arquivo não é enviado para a internet; funciona no navegador.
// =========================================================
const musicInput = document.getElementById("musicFile");
const audioPlayer = document.getElementById("player");
const fileName = document.getElementById("fileName");
const trackTitle = document.getElementById("trackTitle");

let currentAudioUrl = null;

musicInput.addEventListener("change", () => {
  const selectedFile = musicInput.files[0];

  if (!selectedFile) return;

  // Libera o endereço temporário anterior, se houver.
  if (currentAudioUrl) {
    URL.revokeObjectURL(currentAudioUrl);
  }

  currentAudioUrl = URL.createObjectURL(selectedFile);
  audioPlayer.src = currentAudioUrl;
  audioPlayer.load();

  fileName.textContent = `Música selecionada: ${selectedFile.name}`;
  trackTitle.textContent = selectedFile.name.replace(/\.[^/.]+$/, "");
});
