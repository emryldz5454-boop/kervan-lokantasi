// Menü kategorilerine göre filtreleme
const tabs = document.querySelectorAll(".tab");
const items = document.querySelectorAll(".menu-list li");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const filter = tab.dataset.filter;
    tabs.forEach((t) => {
      const aktif = t === tab;
      t.classList.toggle("active", aktif);
      t.setAttribute("aria-selected", aktif);
    });
    items.forEach((item) => {
      item.hidden = filter !== "hepsi" && item.dataset.cat !== filter;
    });
  });
});

// Rezervasyon formu: basit doğrulama (veri bir sunucuya gönderilmez)
const form = document.getElementById("rezervasyon-form");
const mesaj = document.getElementById("form-mesaj");
const tarihInput = form.elements["tarih"];

// Geçmiş tarih seçilemesin
tarihInput.min = new Date().toISOString().split("T")[0];

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const ad = form.elements["ad"];
  const kisi = form.elements["kisi"];
  let hata = "";

  [ad, tarihInput, kisi].forEach((el) => el.classList.remove("error"));

  if (ad.value.trim().length < 3) {
    ad.classList.add("error");
    hata = "Lütfen adınızı ve soyadınızı yazın.";
  } else if (!tarihInput.value || tarihInput.value < tarihInput.min) {
    tarihInput.classList.add("error");
    hata = "Bugün veya sonraki bir tarih seçin.";
  } else if (kisi.value < 1 || kisi.value > 12) {
    kisi.classList.add("error");
    hata = "Kişi sayısı 1 ile 12 arasında olmalı.";
  }

  if (hata) {
    mesaj.className = "hata";
    mesaj.textContent = hata;
    return;
  }

  mesaj.className = "ok";
  mesaj.textContent = `Teşekkürler ${ad.value.trim()}, ${tarihInput.value} için ${kisi.value} kişilik talebiniz alındı.`;
  form.reset();
  kisi.value = 2;
});
