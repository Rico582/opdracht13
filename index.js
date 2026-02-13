// Stap 3 — Variabelen
const BTW = 0.21;
let totaal = 0;

// Stap 4 — Functie bereken()
function bereken(prijs, aantal) {
  return prijs * aantal * (1 + BTW);
}

// Stap 5 — Pak HTML-elementen
const prijsInput = document.querySelector("#prijs");
const aantalInput = document.querySelector("#aantal");
const berekenBtn = document.querySelector("#bereken");
const meldingEl = document.querySelector("#melding");
const totaalEl = document.querySelector("#totaal");

// Stap 6 — Click-event
berekenBtn.addEventListener("click", () => {
  const prijs = Number(prijsInput.value);
  const aantal = Number(aantalInput.value);

  // Controle 1: velden leeg
  if (!prijsInput.value || !aantalInput.value) {
    meldingEl.textContent = "Vul alles in.";
    totaalEl.textContent = "";
    return;
  }

  // Stap 8 — Extra controle
  if (Number.isNaN(prijs) || Number.isNaN(aantal) || prijs < 0 || aantal <= 0) {
    meldingEl.textContent =
      "Gebruik geldige nummers (prijs >= 0, aantal > 0).";
    totaalEl.textContent = "";
    return;
  }

  // Berekening uitvoeren
  totaal = bereken(prijs, aantal);

  // Output tonen
  meldingEl.textContent = "";
  totaalEl.textContent = "Totaal (incl. btw): €" + totaal.toFixed(2);

  // JSON opslag in console
  const berekening = {
    prijs,
    aantal,
    totaal: Number(totaal.toFixed(2)),
  };

  console.log(JSON.stringify(berekening));
});
