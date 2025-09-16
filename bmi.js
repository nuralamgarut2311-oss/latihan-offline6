    function hitungBMI() {
      const berat = parseFloat(document.getElementById("berat").value);
      const tinggiCm = parseFloat(document.getElementById("tinggi").value);
      const hasil = document.getElementById("hasil");

      if (isNaN(berat) || isNaN(tinggiCm) || berat <= 0 || tinggiCm <= 0) {
        hasil.textContent = "Masukkan berat dan tinggi yang valid!";
        return;
      }

      const tinggiM = tinggiCm / 100;
      const bmi = berat / (tinggiM * tinggiM);
      let kategori = "";

      if (bmi < 18.5) {
        kategori = "Kurus";
      } else if (bmi >= 18.5 && bmi <= 24.9) {
        kategori = "Normal (Ideal)";
      } else if (bmi >= 25 && bmi <= 29.9) {
        kategori = "Kelebihan Berat Badan";
      } else if (bmi >= 30 && bmi <= 34.9) {
        kategori = "Obesitas Kelas 1";
      } else if (bmi >= 35 && bmi <= 39.9) {
        kategori = "Obesitas Kelas 2";
      } else {
        kategori = "Obesitas Kelas 3";
      }

      hasil.innerHTML = `
        <p>BMI Anda: ${bmi.toFixed(2)}</p>
        <p>Kategori: <strong>${kategori}</strong></p>
      `;
    }

    function resetForm() {
      document.getElementById("berat").value = "";
      document.getElementById("tinggi").value = "";
      document.getElementById("hasil").innerHTML = "";
    }