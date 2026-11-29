const schermataIniziale = document.getElementById("schermata-iniziale");
const schermataNome = document.getElementById("schermata-nome");
const schermataSaluti = document.getElementById("schermata-saluti");
const schermataHub = document.getElementById("schermata-hub");

const btnSi = document.getElementById("btn-si");
const btnNo = document.getElementById("btn-no");
const btnTornaInizio = document.getElementById("btn-torna-inizio");
const btnEsci = document.getElementById("btn-esci");

const formNome = document.getElementById("form-nome");
const inputNome = document.getElementById("input-nome");

const salutoUtente = document.getElementById("saluto-utente");
const puntiUtente = document.getElementById("punti-utente");
const btnHamburger = document.getElementById("btn-hamburger");
const menuFiltri = document.getElementById("menu-filtri");
const filtroItems = document.querySelectorAll(".filtro-item");
const grigliaGiochi = document.getElementById("griglia-giochi");

const CHIAVE_NOME = "ammazzatempo_nome";
const CHIAVE_PUNTI = "ammazzatempo_punti";
const SLOT_TOTALI = 6;

const GIOCHI = [
  {
    id: "gioco-1",
    nome: "Gioco 1",
    icona: "🎮",
    categoria: "arcade"
  }
];

let categoriaAttiva = "tutti";

function mostraSchermata(schermataAttiva) {
  schermataIniziale.classList.add("hidden");
  schermataNome.classList.add("hidden");
  schermataSaluti.classList.add("hidden");
  schermataHub.classList.add("hidden");
  schermataAttiva.classList.remove("hidden");
}

function aggiornaIntestazioneHub() {
  const nome = localStorage.getItem(CHIAVE_NOME) || "Nome";
  const punti = Number(localStorage.getItem(CHIAVE_PUNTI) || 0);
  salutoUtente.textContent = `Ciao, ${nome}!`;
  puntiUtente.textContent = `${punti} pt`;
}

function renderGrigliaGiochi() {
  const filtrati = categoriaAttiva === "tutti"
    ? GIOCHI
    : GIOCHI.filter((gioco) => gioco.categoria === categoriaAttiva);

  const cardGiochiHtml = filtrati.map((gioco) => `
    <button type="button" class="card-quadrato" data-gioco="${gioco.id}">
      <span class="card-icona">${gioco.icona}</span>
      <span>${gioco.nome}</span>
    </button>
  `).join("");

  const slotVuotiCount = Math.max(0, SLOT_TOTALI - filtrati.length);
  const slotVuotiHtml = Array.from({ length: slotVuotiCount }, () => `
    <div class="card-vuota" aria-hidden="true">
      <span>＋</span>
      <span>Presto</span>
    </div>
  `).join("");

  grigliaGiochi.innerHTML = cardGiochiHtml + slotVuotiHtml;
}

function apriHub() {
  aggiornaIntestazioneHub();
  renderGrigliaGiochi();
  mostraSchermata(schermataHub);
}

const nomeSalvato = localStorage.getItem(CHIAVE_NOME);
if (nomeSalvato) {
  inputNome.value = nomeSalvato;
}

btnSi.addEventListener("click", () => {
  mostraSchermata(schermataNome);
  inputNome.focus();
});

btnNo.addEventListener("click", () => {
  mostraSchermata(schermataSaluti);
});

btnTornaInizio.addEventListener("click", () => {
  mostraSchermata(schermataIniziale);
});

btnEsci.addEventListener("click", () => {
  menuFiltri.classList.add("hidden");
  btnHamburger.setAttribute("aria-expanded", "false");
  mostraSchermata(schermataSaluti);
});

formNome.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nome = inputNome.value.trim();
  if (!nome) {
    inputNome.focus();
    return;
  }

  localStorage.setItem(CHIAVE_NOME, nome);
  apriHub();
});

btnHamburger.addEventListener("click", () => {
  const aperto = !menuFiltri.classList.contains("hidden");
  menuFiltri.classList.toggle("hidden", aperto);
  btnHamburger.setAttribute("aria-expanded", String(!aperto));
});

filtroItems.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoriaAttiva = btn.dataset.categoria;
    filtroItems.forEach((item) => item.classList.remove("active"));
    btn.classList.add("active");
    renderGrigliaGiochi();
  });
});

grigliaGiochi.addEventListener("click", (evento) => {
  const card = evento.target.closest(".card-quadrato");
  if (!card) return;
  console.log("Avvio gioco:", card.dataset.gioco);
});