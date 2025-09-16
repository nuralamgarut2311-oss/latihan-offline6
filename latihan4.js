// Hitung luas persegi panjang

// const prompt = require("prompt-sync")();
// const luaspersegipanjang = function(panjang, lebar){return panjang * lebar;}

//     let panjang = parseFloat(prompt("Masukan panjang: "));
//     let lebar = parseFloat(prompt("Masukan Lebar: "));

//     console.log(`Luas persegi panjang adalah: ${luaspersegipanjang(panjang, lebar)}`);


const prompt = require("prompt-sync")();
const luaslingkaran = (jari) => {
    return 3.14*jari*jari;
}

    let jari = parseFloat(prompt("Masukan Nilai Jari-jari: "));

    console.log(`Luas persegi panjang adalah: ${luaslingkaran(jari)}`);