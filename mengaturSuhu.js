// const prompt = require("prompt-sync")();
function konversiSuhu(){

const suhu = parseFloat(document.getElementById("inputSuhu").value);
const satuan =document.getElementById("satuanAwal").value;
const hasil = document.getElementById("hasil");

if (isNaN(suhu)) {
    hasil.textContent = "Masukan angka suhu yang valid!";
    return;
}

 let c, f, k, r;

  switch (satuan) {
    case "c":
      c = suhu;
      f = (c * 9/5) + 32;
      k = c + 273.15;
      r = c * 0.8;
      break;
    case "f":
      f = suhu;
      c = (f - 32) * 5/9;
      k = c + 273.15;
      r = (f - 32) * 4/9;
      break;
    case "k":
      k = suhu;
      c = k - 273.15;
      f = (c * 9/5) + 32;
      r = c * 0.8;
      break;
    case "r":
      r = suhu;
      c = r * 1.25;
      f = (r * 2.25) + 32;
      k = c + 273.15;
      break;
    default:
      hasil.textContent = "Satuan tidak dikenal!";
      return;
  }

      hasil.innerHTML = `
    <p>Celcius: ${c.toFixed(2)} °C</p>
    <p>Fahrenheit: ${f.toFixed(2)} °F</p>
    <p>Kelvin: ${k.toFixed(2)} K</p>
    <p>Reamur: ${r.toFixed(2)} °R</p>
  `;
}

function resetForm() {
  document.getElementById("inputSuhu").value = "";
  document.getElementById("satuanAwal").value = "c";
  document.getElementById("hasil").innerHTML = "";
}