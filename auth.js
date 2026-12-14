(function () {
  var KULLANICI_ANAHTAR = "oyunlog_kullanicilar";
  var OTURUM_ANAHTAR = "oyunlog_oturum";
  var KORUNAN_SAYFALAR = ["liste.html", "profil.html", "oyun-ekle.html"];

  function oku(anahtar, varsayilan) {
    try {
      var veri = localStorage.getItem(anahtar);
      return veri ? JSON.parse(veri) : varsayilan;
    } catch (e) {
      return varsayilan;
    }
  }

  function yaz(anahtar, deger) {
    try {
      localStorage.setItem(anahtar, JSON.stringify(deger));
      return true;
    } catch (e) {
      return false;
    }
  }

  function kullanicilariGetir() {
    var liste = oku(KULLANICI_ANAHTAR, []);
    return Array.isArray(liste) ? liste : [];
  }

  function aktifKullanici() {
    var ad = oku(OTURUM_ANAHTAR, null);
    if (!ad) {
      return null;
    }
    var liste = kullanicilariGetir();
    for (var i = 0; i < liste.length; i++) {
      if (liste[i].ad === ad) {
        return liste[i];
      }
    }
    return null;
  }

  function ozet(metin) {
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      var veri = new TextEncoder().encode(metin);
      return window.crypto.subtle.digest("SHA-256", veri).then(function (tampon) {
        var baytlar = new Uint8Array(tampon);
        var sonuc = "";
        for (var i = 0; i < baytlar.length; i++) {
          sonuc += ("0" + baytlar[i].toString(16)).slice(-2);
        }
        return sonuc;
      });
    }
    var h = 5381;
    for (var j = 0; j < metin.length; j++) {
      h = ((h << 5) + h + metin.charCodeAt(j)) | 0;
    }
    return Promise.resolve("d" + (h >>> 0).toString(16));
  }

  function sifreOzeti(ad, sifre) {
    return ozet("oyunlog:" + ad.toLowerCase() + ":" + sifre);
  }

  function hata(mesaj) {
    return Promise.resolve({ ok: false, mesaj: mesaj });
  }

  function kayitOl(ad, eposta, bio, sifre, tekrar) {
    ad = ad.trim();
    eposta = eposta.trim().toLowerCase();
    bio = bio.trim();

    if (!/^[A-Za-z0-9_]{3,20}$/.test(ad)) {
      return hata("Kullanıcı adı 3-20 karakter olmalı; sadece harf, rakam ve alt çizgi içerebilir.");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eposta)) {
      return hata("Geçerli bir e-posta adresi gir.");
    }
    if (sifre.length < 6) {
      return hata("Şifre en az 6 karakter olmalı.");
    }
    if (sifre !== tekrar) {
      return hata("Şifreler birbiriyle eşleşmiyor.");
    }

    var liste = kullanicilariGetir();
    for (var i = 0; i < liste.length; i++) {
      if (liste[i].ad.toLowerCase() === ad.toLowerCase()) {
        return hata("Bu kullanıcı adı zaten alınmış.");
      }
      if (liste[i].eposta === eposta) {
        return hata("Bu e-posta ile zaten bir hesap var.");
      }
    }

    return sifreOzeti(ad, sifre).then(function (sifreDegeri) {
      liste.push({
        ad: ad,
        eposta: eposta,
        bio: bio,
        sifre: sifreDegeri,
        kayit: new Date().toISOString()
      });
      if (!yaz(KULLANICI_ANAHTAR, liste) || !yaz(OTURUM_ANAHTAR, ad)) {
        return { ok: false, mesaj: "Hesap kaydedilemedi. Tarayıcı depolaması kapalı olabilir." };
      }
      return { ok: true, mesaj: "Hesabın oluşturuldu, yönlendiriliyorsun..." };
    });
  }

  function girisYap(girdi, sifre) {
    var aranan = girdi.trim().toLowerCase();
    var genelHata = "Kullanıcı adı / e-posta veya şifre hatalı.";
    if (!aranan || !sifre) {
      return hata("Tüm alanları doldur.");
    }

    var liste = kullanicilariGetir();
    var bulunan = null;
    for (var i = 0; i < liste.length; i++) {
      if (liste[i].ad.toLowerCase() === aranan || liste[i].eposta === aranan) {
        bulunan = liste[i];
        break;
      }
    }
    if (!bulunan) {
      return hata(genelHata);
    }

    return sifreOzeti(bulunan.ad, sifre).then(function (sifreDegeri) {
      if (sifreDegeri !== bulunan.sifre) {
        return { ok: false, mesaj: genelHata };
      }
      if (!yaz(OTURUM_ANAHTAR, bulunan.ad)) {
        return { ok: false, mesaj: "Oturum açılamadı. Tarayıcı depolaması kapalı olabilir." };
      }
      return { ok: true, mesaj: "Giriş başarılı, yönlendiriliyorsun..." };
    });
  }

  function geriSayfa() {
    var eslesme = /[?&]geri=([^&]+)/.exec(window.location.search);
    if (!eslesme) {
      return "";
    }
    var sayfa = decodeURIComponent(eslesme[1]);
    return KORUNAN_SAYFALAR.indexOf(sayfa) !== -1 ? sayfa : "";
  }

  function korumayiUygula() {
    var korunuyor = document.body && document.body.hasAttribute("data-giris-gerekli");
    if (!korunuyor || aktifKullanici()) {
      return false;
    }
    var sayfa = window.location.pathname.split("/").pop();
    window.location.replace("giris.html?geri=" + encodeURIComponent(sayfa));
    return true;
  }

  function cikisYap() {
    try {
      localStorage.removeItem(OTURUM_ANAHTAR);
    } catch (e) {}
    window.location.href = "index.html";
  }

  function basligiGuncelle() {
    var sag = document.querySelector(".header-sag");
    var kullanici = aktifKullanici();
    if (!sag || !kullanici) {
      return;
    }

    var giris = sag.querySelector(".btn-giris");
    var kayit = sag.querySelector(".btn-kayit");
    if (giris) {
      sag.removeChild(giris);
    }
    if (kayit) {
      sag.removeChild(kayit);
    }

    var ad = document.createElement("a");
    ad.href = "profil.html";
    ad.className = "kullanici-ad";
    ad.textContent = kullanici.ad;

    var cikis = document.createElement("button");
    cikis.type = "button";
    cikis.className = "btn-cikis";
    cikis.textContent = "Çıkış Yap";
    cikis.addEventListener("click", cikisYap);

    sag.appendChild(ad);
    sag.appendChild(cikis);
  }

  function profiliGuncelle() {
    var adKutu = document.getElementById("profil-ad");
    var kullanici = aktifKullanici();
    if (!adKutu || !kullanici) {
      return;
    }

    adKutu.textContent = kullanici.ad;

    var harfKutu = document.getElementById("profil-harf");
    if (harfKutu) {
      harfKutu.textContent = kullanici.ad.charAt(0).toUpperCase();
    }

    var bioKutu = document.getElementById("profil-bio");
    if (bioKutu) {
      bioKutu.textContent = kullanici.bio || "";
      bioKutu.hidden = !kullanici.bio;
    }

    var uyelikKutu = document.getElementById("profil-uyelik");
    if (uyelikKutu && kullanici.kayit) {
      var tarih = new Date(kullanici.kayit);
      if (!isNaN(tarih.getTime())) {
        uyelikKutu.textContent = "Üyelik Tarihi: " + tarih.toLocaleDateString("tr-TR", { month: "long", year: "numeric" });
      }
    }
  }

  function mesajGoster(kutu, mesaj, basarili) {
    kutu.textContent = mesaj;
    kutu.className = basarili ? "form-mesaj basarili" : "form-mesaj";
  }

  function formuBagla(form, gonder) {
    var mesaj = document.getElementById("form-mesaj");
    var buton = form.querySelector("button[type=submit]");

    form.addEventListener("submit", function (olay) {
      olay.preventDefault();
      mesajGoster(mesaj, "", false);
      buton.disabled = true;

      gonder().then(function (sonuc) {
        mesajGoster(mesaj, sonuc.mesaj, sonuc.ok);
        if (sonuc.ok) {
          window.setTimeout(function () {
            window.location.href = geriSayfa() || "index.html";
          }, 700);
        } else {
          buton.disabled = false;
        }
      });
    });
  }

  function formlariBagla() {
    var girisFormu = document.getElementById("giris-formu");
    var kayitFormu = document.getElementById("kayit-formu");

    if ((girisFormu || kayitFormu) && aktifKullanici()) {
      window.location.replace(geriSayfa() || "index.html");
      return;
    }

    var geri = geriSayfa();
    if (geri) {
      var baglantilar = document.querySelectorAll(".auth-alt a");
      for (var i = 0; i < baglantilar.length; i++) {
        baglantilar[i].href = baglantilar[i].getAttribute("href").split("?")[0] + "?geri=" + encodeURIComponent(geri);
      }
    }

    if (girisFormu) {
      formuBagla(girisFormu, function () {
        return girisYap(
          document.getElementById("g-girdi").value,
          document.getElementById("g-sifre").value
        );
      });
    }

    if (kayitFormu) {
      formuBagla(kayitFormu, function () {
        return kayitOl(
          document.getElementById("k-ad").value,
          document.getElementById("k-eposta").value,
          document.getElementById("k-bio").value,
          document.getElementById("k-sifre").value,
          document.getElementById("k-sifre2").value
        );
      });
    }
  }

  window.Auth = {
    aktifKullanici: aktifKullanici,
    girisYap: girisYap,
    kayitOl: kayitOl,
    cikisYap: cikisYap
  };

  if (!korumayiUygula()) {
    basligiGuncelle();
    profiliGuncelle();
    formlariBagla();
  }
})();
