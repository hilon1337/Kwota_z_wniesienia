
const kwotaBrutto = document.getElementById("kwotaBrutto");
const prowizja = document.getElementById("prowizja");
const liczbaOsob = document.getElementById("liczbaOsob");

const wynikBrutto = document.getElementById("wynikBrutto");
const wynikNetto = document.getElementById("wynikNetto");
const wynikProwizja = document.getElementById("wynikProwizja");
const wynikOsoby = document.getElementById("wynikOsoby");
const wynikNaOsobe = document.getElementById("wynikNaOsobe");

const log = document.getElementById("log");
const reset = document.getElementById("reset");

// FORMATOWANIE KWOT
function formatPLN(kwota) {
    return kwota.toLocaleString("pl-PL", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }) + " zł";
}

// OBLICZANIE WYPŁATY
function oblicz() {

    const brutto = Math.max(0, Number(kwotaBrutto.value) || 0);
    const procent = Number(prowizja.value);
    const osoby = Number(liczbaOsob.value);

    // KROK 1 - BRUTTO NA NETTO
    const netto = brutto / 1.23;

    // KROK 2 - OBLICZENIE PROWIZJI
    const kwotaProwizji = netto * procent;

    // KROK 3 - PODZIAŁ NA OSOBY
    const naOsobe = kwotaProwizji / osoby;

    // AKTUALIZACJA WYNIKÓW
    wynikBrutto.textContent = formatPLN(brutto);
    wynikNetto.textContent = formatPLN(netto);
    wynikProwizja.textContent = formatPLN(kwotaProwizji);
    wynikOsoby.textContent = osoby + (osoby === 1 ? " osoba" : " osoby");
    wynikNaOsobe.textContent = formatPLN(naOsobe);

    // LOG OBLICZEŃ
    let trescLog = "";

    trescLog += `
        <div class="log-section">
            <strong>1. Kwota wniesienia brutto</strong>
            ${formatPLN(brutto)}
        </div>
    `;

    trescLog += `
        <div class="log-section">
            <strong>2. Obliczenie kwoty netto</strong>
            ${formatPLN(brutto)} ÷ 1,23 = ${formatPLN(netto)}
        </div>
    `;

    trescLog += `
        <div class="log-section">
            <strong>3. Obliczenie prowizji (${(procent * 100).toFixed(0)}%)</strong>
            ${formatPLN(netto)} × ${(procent * 100).toFixed(0)}% = ${formatPLN(kwotaProwizji)}
        </div>
    `;

    trescLog += `
        <div class="log-section">
            <strong>4. Podział na ${osoby} ${osoby === 1 ? "osobę" : "osoby"}</strong>
            ${formatPLN(kwotaProwizji)} ÷ ${osoby} = ${formatPLN(naOsobe)}
        </div>
    `;

    trescLog += `
        <div class="log-total">
            WYPŁATA NA OSOBĘ: ${formatPLN(naOsobe)}
        </div>
    `;

    log.innerHTML = trescLog;
}

// AUTOMATYCZNE PRZELICZANIE
kwotaBrutto.addEventListener("input", oblicz);
prowizja.addEventListener("change", oblicz);
liczbaOsob.addEventListener("change", oblicz);

// CZYSZCZENIE KALKULATORA
reset.addEventListener("click", () => {
    kwotaBrutto.value = "";
    prowizja.value = "0.35";
    liczbaOsob.value = "3";

    oblicz();
});

// PIERWSZE OBLICZENIE
oblicz();
