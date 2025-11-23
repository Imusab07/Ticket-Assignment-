const dropZone = document.getElementById("dropZone");
const fileInput = document.getElementById("fileUpload");
const form = document.getElementById("ticketForm");
const message = document.getElementById("successMessage");

// Click upload box triggers file select
dropZone.addEventListener("click", () => fileInput.click());

dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropZone.style.background = "rgba(124,255,1,0.15)";
});

dropZone.addEventListener("dragleave", () => {
  dropZone.style.background = "transparent";
});

dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  fileInput.files = e.dataTransfer.files;
  dropZone.innerHTML = `<strong>📁 ${fileInput.files[0].name}</strong>`;
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  message.innerText = "🎟 Ticket Successfully Generated!";
});
