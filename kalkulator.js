// const prompt = require("prompt-sync")();
function operator(){

let angka1 = parseFloat(document.getElementById("angka1").value);
let angka2 = parseFloat(document.getElementById("angka2").value);
let operator = document.getElementById("operator").value;

let hasil;

if (operator === '+') { hasil = angka1 + angka2;}
else if (operator === '-') {hasil = angka1 - angka2;}
else if (operator === '*') {hasil = angka1 * angka2;}
else if (operator === '/') {hasil = angka1 / angka2;}
else {hasil = "Operator tidak valid";}

document.getElementById("hasil").textContent = `Hasil : ${hasil}`;
}

function resetForm() {
  document.getElementById("angka1").value = "";
  document.getElementById("angka2").value = "";
  document.getElementById("operator").value = "+";
  document.getElementById("hasil").textContent = "";
}

// console.log(`Hasil Dari ${angka1} ${operator} ${angka2} = ${hasil} `);

