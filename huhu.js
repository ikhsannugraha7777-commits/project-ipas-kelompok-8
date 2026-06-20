// =========================
// FILE : script.js
// =========================

// ANIMASI SAAT SCROLL
const cards = document.querySelectorAll(
'.card, .anggota, .produk, .galeri img'
);

window.addEventListener('scroll', () => {

  cards.forEach(card => {

    const posisi = card.getBoundingClientRect().top;
    const layar = window.innerHeight;

    if(posisi < layar - 100){
      card.classList.add('muncul');
    }

  });

});

// EFEK KETIK HERO
const text = "Kreasi Vas Hias, Kipas Lipat & Pot Gantung Ramah Lingkungan";
let i = 0;

function ketik(){
  if(i < text.length){
    document.querySelector(".hero-text h1")
    .innerHTML += text.charAt(i);

    i++;
    setTimeout(ketik, 100);
  }
}

document.querySelector(".hero-text h1").innerHTML = "";
ketik();

const form = document.getElementById("formKomentar");
const daftarKomentar = document.getElementById("daftarKomentar");

form.addEventListener("submit", function(e){

  e.preventDefault();

  const nama = document.getElementById("nama").value;
  const pesan = document.getElementById("pesan").value;

  const komentarBaru = document.createElement("div");

  komentarBaru.classList.add("komen");

  komentarBaru.innerHTML = `
    <h4>${nama}</h4>
    <p>${pesan}</p>
  `;

  daftarKomentar.prepend(komentarBaru);

  form.reset();
});