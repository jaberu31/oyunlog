
const tumOyunlar = [
  {
    id: "gta5",
    isim: "Grand Theft Auto V",
    kapak: "img/gta5.jpg",
    puan: "4.6 / 5",
    detay: "2013 - Puan: 4.6",
    yil: 2013,
    gelistirici: "Rockstar North",
    tur: "Açık Dünya Aksiyon",
    aciklama: "Los Santos şehrinde üç farklı suçlunun tehlikeli soygunlara ve suç dünyasına atılmasını konu alır."
  },
  {
    id: "rdr2",
    isim: "Red Dead Redemption 2",
    kapak: "img/rdr2.jpg",
    puan: "4.9 / 5",
    detay: "2018 - Puan: 4.9",
    durum: "tamamlandi",
    durumMetin: "Tamamlandı",
    yil: 2018,
    gelistirici: "Rockstar Games",
    tur: "Açık Dünya Aksiyon",
    aciklama: "1899 Amerikası'nda geçen oyunda Arthur Morgan ve Van der Linde çetesinin vahşi batıdaki hayatta kalma mücadelesi anlatılmaktadır."
  },
  {
    id: "elden-ring",
    isim: "Elden Ring",
    kapak: "img/elden-ring.jpg",
    puan: "4.8 / 5",
    detay: "2022 - Puan: 4.8",
    durum: "oynaniyor",
    durumMetin: "Oynanıyor",
    yil: 2022,
    gelistirici: "FromSoftware",
    tur: "Action RPG",
    aciklama: "Elden Ring, FromSoftware tarafından geliştirilen geniş bir açık dünya aksiyon rol yapma oyunudur."
  },
  {
    id: "cyberpunk2077",
    isim: "Cyberpunk 2077",
    kapak: "img/cyberpunk2077.jpg",
    puan: "4.2 / 5",
    detay: "2020 - Puan: 4.2",
    durum: "tamamlandi",
    durumMetin: "Tamamlandı",
    yil: 2020,
    gelistirici: "CD Projekt Red",
    tur: "Cyberpunk RPG",
    aciklama: "Night City'de geçen açık dünya bir aksiyon-macera hikâyesidir."
  },
  {
    id: "hollow-knight",
    isim: "Hollow Knight",
    kapak: "img/hollow-knight.jpg",
    puan: "4.7 / 5",
    detay: "2017 - Puan: 4.7",
    yil: 2017,
    gelistirici: "Team Cherry",
    tur: "Metroidvania",
    aciklama: "Hallownest'in derinliklerinde geçen aksiyon dolu bir 2D Metroidvania macerası."
  },
  {
    id: "gow",
    isim: "God of War",
    kapak: "img/gow.jpg",
    puan: "4.8 / 5",
    detay: "2018 - Puan: 4.8",
    yil: 2018,
    gelistirici: "Santa Monica Studio",
    tur: "Aksiyon / Macera",
    aciklama: "Kratos, İskandinav tanrılarının ve canavarlarının dünyasında oğlu Atreus ile yaşar."
  },
  {
    id: "botw",
    isim: "The Legend of Zelda: BOTW",
    kapak: "img/botw.jpg",
    puan: "4.8 / 5",
    detay: "2017 - Puan: 4.8",
    yil: 2017,
    gelistirici: "Nintendo",
    tur: "Açık Dünya Macera",
    aciklama: "Hyrule krallığında geçen devasa açık dünya macerası."
  },
  {
    id: "portal2",
    isim: "Portal 2",
    kapak: "img/portal2.jpg",
    puan: "4.9 / 5",
    detay: "2011 - Puan: 4.9",
    yil: 2011,
    gelistirici: "Valve",
    tur: "Bulmaca ",
    aciklama: "Aperture Science tesislerinde portal silahı ile bulmaca çözme deneyimi."
  },
  {
    id: "spiderman",
    isim: "Marvel's Spider-Man",
    kapak: "img/spiderman.jpg",
    puan: "4.5 / 5",
    detay: "2018 - Puan: 4.5",
    yil: 2018,
    gelistirici: "Insomniac Games",
    tur: "Aksiyon / Macera",
    aciklama: "New York sokaklarında ağ atarak suçla mücadele eden Peter Parker'ın hikayesi."
  },
  {
    id: "gta6",
    isim: "Grand Theft Auto VI",
    kapak: "img/gta6.jpg",
    puan: "Henüz Çıkmadı",
    detay: "19 Kasım 2026",
    durum: "planlaniyor",
    durumMetin: "Planlanıyor",
    yil: 2026,
    gelistirici: "Rockstar Games",
    tur: "Açık Dünya Aksiyon",
    aciklama: "Vice City sokaklarında geçen yeni nesil GTA deneyimi."
  },
  {
    id: "metro2039",
    isim: "METRO 2039",
    kapak: "img/metro2039.jpg",
    puan: "Henüz Çıkmadı",
    detay: "4 Şubat 2027",
    yil: 2027,
    gelistirici: "4A Games",
    tur: "Post-Apokaliptik FPS",
    aciklama: "Kıyamet sonrası tünellerde geçen radyoaktif hayatta kalma mücadelesi."
  },
  {
    id: "re-veronica",
    isim: "Resident Evil Veronica",
    kapak: "img/re-veronica.jpg",
    puan: "Henüz Çıkmadı",
    detay: "31 Aralık 2027",
    yil: 2027,
    gelistirici: "Capcom",
    tur: "Survival Horror",
    aciklama: "Claire Redfield'ın Umbrella tesislerindeki kaçış mücadelesi."
  },
  {
    id: "yakuza0",
    isim: "Yakuza 0",
    kapak: "img/yakuza0.jpg",
    puan: "Puanlanmadı",
    detay: "2015 - RGG Studio",
    yil: 2015,
    gelistirici: "RGG Studio",
    tur: "Aksiyon / Macera",
    aciklama: "1988 Japonya'sında Kazuma Kiryu ve Goro Majima'nın hikâyelerini anlatan beat 'em up ağırlıklı macera."
  },
  {
    id: "p3r",
    isim: "Persona 3 Reload",
    kapak: "img/p3r.jpg",
    puan: "Puanlanmadı",
    detay: "2024 - Atlus",
    yil: 2024,
    gelistirici: "Atlus",
    tur: "JRPG",
    aciklama: "Gündüzleri lise öğrencisi olan karakterin geceleri Dark Hour'da Tartarus'a tırmanışını anlatan JRPG."
  },
  {
    id: "nier",
    isim: "NieR Replicant ver.1.22474487139...",
    kapak: "img/nier.png",
    puan: "Puanlanmadı",
    detay: "2021 - Toylogic",
    yil: 2021,
    gelistirici: "Toylogic",
    tur: "Action RPG",
    aciklama: "Kız kardeşini kurtarmaya çalışan bir kahramanın hikâyesini anlatan Action RPG."
  }
];


const KUTUPHANE_TABAN = 'oyunlog_kutuphane';
const FAVORI_TABAN = 'oyunlog_favoriler';
const PUAN_TABAN = 'oyunlog_puanlar';
const ESKI_VERI_BAYRAGI = 'oyunlog_eski_veri_tasindi';
const DURUM_METINLERI = {
  tamamlandi: 'Tamamlandı',
  oynaniyor: 'Oynanıyor',
  planlaniyor: 'Planlanıyor'
};

function depoOku(anahtar) {
  try {
    const ham = localStorage.getItem(anahtar);
    return ham ? JSON.parse(ham) : null;
  } catch (e) {
    return null;
  }
}

function depoYaz(anahtar, veri) {
  try {
    localStorage.setItem(anahtar, JSON.stringify(veri));
    return true;
  } catch (e) {
    console.warn('localStorage kullanılamıyor:', e);
    return false;
  }
}

function aktifKullaniciAdi() {
  const kullanici = window.Auth ? window.Auth.aktifKullanici() : null;
  return kullanici ? kullanici.ad.toLowerCase() : null;
}

function kullaniciAnahtari(taban) {
  const ad = aktifKullaniciAdi();
  return ad ? `${taban}:${ad}` : null;
}

function eskiVeriyiTasi() {
  const ad = aktifKullaniciAdi();
  if (!ad) return;
  try {
    if (localStorage.getItem(ESKI_VERI_BAYRAGI)) return;
    [KUTUPHANE_TABAN, FAVORI_TABAN, PUAN_TABAN].forEach(taban => {
      const eski = localStorage.getItem(taban);
      if (eski !== null && localStorage.getItem(`${taban}:${ad}`) === null) {
        localStorage.setItem(`${taban}:${ad}`, eski);
      }
    });
    localStorage.setItem(ESKI_VERI_BAYRAGI, ad);
  } catch (e) {
    console.warn('Eski veri taşınamadı:', e);
  }
}

function kutuphaneyiOku() {
  const anahtar = kullaniciAnahtari(KUTUPHANE_TABAN);
  if (!anahtar) return {};
  const kutuphane = depoOku(anahtar);
  return kutuphane && typeof kutuphane === 'object' && !Array.isArray(kutuphane) ? kutuphane : {};
}

function oyunDurumu(id) {
  return kutuphaneyiOku()[id] || '';
}

function durumuKaydet(id, durum) {
  const anahtar = kullaniciAnahtari(KUTUPHANE_TABAN);
  if (!anahtar) return;
  const kutuphane = kutuphaneyiOku();
  kutuphane[id] = durum;
  depoYaz(anahtar, kutuphane);
}

function kutuphanedenCikar(id) {
  const anahtar = kullaniciAnahtari(KUTUPHANE_TABAN);
  if (!anahtar) return;
  const kutuphane = kutuphaneyiOku();
  delete kutuphane[id];
  depoYaz(anahtar, kutuphane);
}

function kutuphaneOyunlari() {
  const kutuphane = kutuphaneyiOku();
  return tumOyunlar
    .filter(o => kutuphane[o.id])
    .map(o => ({ ...o, durum: kutuphane[o.id], durumMetin: DURUM_METINLERI[kutuphane[o.id]] }));
}

function puanlariOku() {
  const anahtar = kullaniciAnahtari(PUAN_TABAN);
  if (!anahtar) return {};
  const puanlar = depoOku(anahtar);
  return puanlar && typeof puanlar === 'object' && !Array.isArray(puanlar) ? puanlar : {};
}

function kullaniciPuani(id) {
  const p = Number(puanlariOku()[id]);
  return p >= 1 && p <= 5 ? p : 0;
}

function puanVer(id, puan) {
  const anahtar = kullaniciAnahtari(PUAN_TABAN);
  if (!anahtar) return;
  const puanlar = puanlariOku();
  puanlar[id] = puan;
  depoYaz(anahtar, puanlar);
}

function puanKaldir(id) {
  const anahtar = kullaniciAnahtari(PUAN_TABAN);
  if (!anahtar) return;
  const puanlar = puanlariOku();
  delete puanlar[id];
  depoYaz(anahtar, puanlar);
}

function favorileriOku() {
  const anahtar = kullaniciAnahtari(FAVORI_TABAN);
  if (!anahtar) return [];
  const favoriler = depoOku(anahtar);
  return Array.isArray(favoriler) ? favoriler : [];
}

function favorideMi(id) {
  return favorileriOku().includes(id);
}

function favoriDegistir(id) {
  const anahtar = kullaniciAnahtari(FAVORI_TABAN);
  if (!anahtar) return false;
  let favoriler = favorileriOku();
  if (favoriler.includes(id)) {
    favoriler = favoriler.filter(f => f !== id);
  } else {
    favoriler.push(id);
  }
  depoYaz(anahtar, favoriler);
  return favoriler.includes(id);
}

const OZEL_OYUN_ANAHTAR = 'oyunlog_ozel_oyunlar';

const VARSAYILAN_KAPAK = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="340" height="460">' +
  '<rect width="100%" height="100%" fill="#4a5d8f"/>' +
  '<text x="50%" y="50%" fill="#e8eaf6" font-family="Arial" font-size="40" ' +
  'text-anchor="middle" dominant-baseline="middle">Kapak Yok</text></svg>'
);

function kacis(metin) {
  return String(metin)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function ozelOyunlariOku() {
  const liste = depoOku(OZEL_OYUN_ANAHTAR);
  if (!Array.isArray(liste)) return [];
  return liste.filter(o => o && typeof o.id === 'string' && typeof o.isim === 'string');
}

function ozelOyunuSil(id) {
  depoYaz(OZEL_OYUN_ANAHTAR, ozelOyunlariOku().filter(o => o.id !== id));
  kutuphanedenCikar(id);
  puanKaldir(id);
  const favoriAnahtar = kullaniciAnahtari(FAVORI_TABAN);
  if (favoriAnahtar) depoYaz(favoriAnahtar, favorileriOku().filter(f => f !== id));
}


ozelOyunlariOku().forEach(o => {
  tumOyunlar.push({
    puan: 'Puanlanmadı',
    detay: '',
    kapak: VARSAYILAN_KAPAK,
    yil: '',
    gelistirici: '',
    tur: '',
    aciklama: '',
    ...o,
    ozel: true
  });
});

const populerOyunlar = tumOyunlar.filter(o => ["gta5", "rdr2", "elden-ring", "botw", "hollow-knight", "gow", "portal2", "cyberpunk2077"].includes(o.id));
const beklenenOyunlar = tumOyunlar.filter(o => ["gta6", "metro2039", "re-veronica"].includes(o.id));

function puanGoster(oyun) {
  return oyun.puan.includes('/') ? `★ ${oyun.puan}` : oyun.puan;
}

function kartPuanMetni(oyun) {
  const k = kullaniciPuani(oyun.id);
  return k ? `Puanın: ★ ${k} / 5` : `Puan: ${puanGoster(oyun)}`;
}

function kartlariOlustur(liste, hedefElementId, tip) {
  const hedef = document.getElementById(hedefElementId);
  if (!hedef) return;

  hedef.innerHTML = '';
  liste.forEach(oyun => {
    const oyunDiv = document.createElement('div');
    oyunDiv.className = 'oyun';

    if (tip === 'kutuphane') {
      oyunDiv.innerHTML = `
        <a href="game.html?id=${oyun.id}"><img src="${kacis(oyun.kapak)}" alt="${kacis(oyun.isim)}"></a>
        <h3><a href="game.html?id=${oyun.id}">${kacis(oyun.isim)}</a></h3>
        <span class="durum-etiket ${oyun.durum}">${oyun.durumMetin}</span>
        <p>${kartPuanMetni(oyun)}</p>
        <button class="cikar-btn" data-id="${oyun.id}">Listeden Çıkar</button>
      `;
    } else if (tip === 'favori') {
      oyunDiv.innerHTML = `
        <a href="game.html?id=${oyun.id}"><img src="${kacis(oyun.kapak)}" alt="${kacis(oyun.isim)}"></a>
        <h3><a href="game.html?id=${oyun.id}">${kacis(oyun.isim)}</a></h3>
        <p>${kacis(oyun.detay)}</p>
        <button class="cikar-btn" data-id="${oyun.id}">Favoriden Çıkar</button>
      `;
    } else {
      oyunDiv.innerHTML = `
        <a href="game.html?id=${oyun.id}"><img src="${kacis(oyun.kapak)}" alt="${kacis(oyun.isim)}"></a>
        <h3><a href="game.html?id=${oyun.id}">${kacis(oyun.isim)}</a></h3>
        <p>${kacis(oyun.detay)}</p>
      `;
    }
    hedef.appendChild(oyunDiv);
  });
}

function detaySayfasiniYukle() {
  const baslikEl = document.getElementById('oyun-baslik');
  if (!baslikEl) return;

  const urlParams = new URLSearchParams(window.location.search);
  const oyunId = urlParams.get('id');

  const secilenOyun = oyunId ? tumOyunlar.find(o => o.id === oyunId) : tumOyunlar[0];

  if (!secilenOyun) {
    document.title = 'Oyun Bulunamadı - Oyunlog';
    baslikEl.textContent = 'Oyun bulunamadı';
    document.getElementById('oyun-aciklama').textContent = 'Aradığınız oyun veritabanında yok. Ana sayfadan başka bir oyun seçebilirsiniz.';
    document.getElementById('oyun-meta').textContent = '';
    document.getElementById('oyun-kapak').style.display = 'none';
    const aksiyonlar = document.querySelector('.kullanici-aksiyonlari');
    if (aksiyonlar) aksiyonlar.style.display = 'none';
    return;
  }

  const sayfaBasligi = document.getElementById('sayfa-basligi');
  if (sayfaBasligi) sayfaBasligi.textContent = `${secilenOyun.isim} - Oyunlog`;

  baslikEl.textContent = secilenOyun.isim;

  const kapakEl = document.getElementById('oyun-kapak');
  if (kapakEl) {
    kapakEl.src = secilenOyun.kapak;
    kapakEl.alt = secilenOyun.isim;
  }

  const puanEl = document.getElementById('oyun-puan');
  if (puanEl) puanEl.textContent = secilenOyun.puan;

  const aciklamaEl = document.getElementById('oyun-aciklama');
  if (aciklamaEl) aciklamaEl.textContent = secilenOyun.aciklama;

  const metaEl = document.getElementById('oyun-meta');
  if (metaEl) {
    metaEl.innerHTML = `<strong>Çıkış Yılı:</strong> ${secilenOyun.yil} | <strong>Geliştirici:</strong> ${kacis(secilenOyun.gelistirici)} | <strong>Tür:</strong> ${kacis(secilenOyun.tur)}`;
  }

  const girisYapildi = !!aktifKullaniciAdi();
  if (!girisYapildi) {
    const aksiyonKutusu = document.querySelector('.kullanici-aksiyonlari');
    if (aksiyonKutusu) {
      aksiyonKutusu.innerHTML = '<p class="aksiyon-mesaj">Kütüphane, puan ve favori için <a href="giris.html">giriş yap</a> ya da <a href="kayit.html">hesap oluştur</a>.</p>';
    }
  }

  const durumSec = document.getElementById('durum-sec');
  const mesajEl = document.getElementById('aksiyon-mesaj');
  const favoriBtn = document.getElementById('favori-btn');

  function mesajGoster(metin) {
    if (mesajEl) mesajEl.textContent = metin;
  }

  if (durumSec) {
    durumSec.value = oyunDurumu(secilenOyun.id);
    durumSec.addEventListener('change', () => {
      if (durumSec.value === '') {
        kutuphanedenCikar(secilenOyun.id);
        mesajGoster('Oyun kütüphanenden çıkarıldı.');
      } else {
        durumuKaydet(secilenOyun.id, durumSec.value);
        mesajGoster(`Kütüphaneye kaydedildi: ${DURUM_METINLERI[durumSec.value]}`);
      }
    });
  }

  const yildizKutu = document.getElementById('yildizlar');
  const puanBilgi = document.getElementById('puan-bilgi');
  if (yildizKutu && puanBilgi) {
    const yildizlar = yildizKutu.querySelectorAll('.yildiz');
    const cikmadi = secilenOyun.puan === 'Henüz Çıkmadı';
    if (cikmadi) yildizKutu.classList.add('pasif');

    function yildizlariGuncelle() {
      const p = kullaniciPuani(secilenOyun.id);
      yildizlar.forEach(y => y.classList.toggle('dolu', Number(y.dataset.puan) <= p));
      if (cikmadi) puanBilgi.textContent = 'Çıkmamış oyun puanlanamaz.';
      else puanBilgi.textContent = p ? `${p} / 5` : 'Henüz puanlamadın';
    }

    yildizKutu.addEventListener('click', e => {
      const y = e.target.closest('.yildiz');
      if (!y || cikmadi) return;
      const p = Number(y.dataset.puan);
      if (kullaniciPuani(secilenOyun.id) === p) {
        puanKaldir(secilenOyun.id);
        mesajGoster('Puanın kaldırıldı.');
      } else {
        puanVer(secilenOyun.id, p);
        mesajGoster(`Puanın kaydedildi: ${p} / 5`);
      }
      yildizlariGuncelle();
    });

    yildizlariGuncelle();
  }

  const silBtn = document.getElementById('sil-btn');
  const silebilir = secilenOyun.ozel && girisYapildi &&
    (!secilenOyun.ekleyen || secilenOyun.ekleyen === aktifKullaniciAdi());
  if (silBtn && silebilir) {
    silBtn.hidden = false;
    silBtn.addEventListener('click', () => {
      if (!confirm(`"${secilenOyun.isim}" siteden tamamen silinsin mi?`)) return;
      ozelOyunuSil(secilenOyun.id);
      window.location.href = 'oyunlar.html';
    });
  }

  if (favoriBtn) {
    const favoriBtnGuncelle = () => {
      const favori = favorideMi(secilenOyun.id);
      favoriBtn.textContent = favori ? '★ Favorilerden Çıkar' : '☆ Favorilere Ekle';
      favoriBtn.classList.toggle('aktif', favori);
    };
    favoriBtnGuncelle();
    favoriBtn.addEventListener('click', () => {
      const eklendi = favoriDegistir(secilenOyun.id);
      favoriBtnGuncelle();
      mesajGoster(eklendi ? 'Profilindeki favorilere eklendi.' : 'Profilindeki favorilerden çıkarıldı.');
    });
  }
}

function profiliGuncelle() {
  const favoriHedef = document.getElementById('favori-oyunlar');
  if (!favoriHedef) return;

  const kutuphane = kutuphaneOyunlari();
  const sayi = durum => kutuphane.filter(o => o.durum === durum).length;
  const puanlilar = tumOyunlar.map(o => kullaniciPuani(o.id)).filter(p => p > 0);
  const ortalama = puanlilar.length
    ? (puanlilar.reduce((t, p) => t + p, 0) / puanlilar.length).toFixed(1)
    : '0';

  const yaz = (id, deger) => {
    const el = document.getElementById(id);
    if (el) el.textContent = deger;
  };
  yaz('stat-toplam', kutuphane.length);
  yaz('stat-tamamlandi', sayi('tamamlandi'));
  yaz('stat-oynaniyor', sayi('oynaniyor'));
  yaz('stat-ortalama', `${ortalama} ★`);

  if (!aktifKullaniciAdi()) {
    favoriHedef.innerHTML = '<p class="bos-mesaj">Profilini ve favorilerini görmek için <a href="giris.html">giriş yap</a> ya da <a href="kayit.html">hesap oluştur</a>.</p>';
    return;
  }

  const favoriler = favorileriOku()
    .map(id => tumOyunlar.find(o => o.id === id))
    .filter(Boolean);

  if (favoriler.length === 0) {
    favoriHedef.innerHTML = '<p class="bos-mesaj">Henüz favori oyunun yok. Bir oyunun sayfasından favorilere ekleyebilirsin.</p>';
    return;
  }
  kartlariOlustur(favoriler, 'favori-oyunlar', 'favori');
}

function profilFavoriButonunuKur() {
  const hedef = document.getElementById('favori-oyunlar');
  if (!hedef) return;
  hedef.addEventListener('click', e => {
    const btn = e.target.closest('.cikar-btn');
    if (!btn) return;
    favoriDegistir(btn.dataset.id);
    profiliGuncelle();
  });
}

function kapagiKucult(dosya) {
  return new Promise((coz, reddet) => {
    const okuyucu = new FileReader();
    okuyucu.onerror = reddet;
    okuyucu.onload = () => {
      const resim = new Image();
      resim.onerror = reddet;
      resim.onload = () => {
        const w = 340, h = 460;
        const tuval = document.createElement('canvas');
        tuval.width = w;
        tuval.height = h;
        const oran = Math.max(w / resim.width, h / resim.height);
        const cw = resim.width * oran;
        const ch = resim.height * oran;
        tuval.getContext('2d').drawImage(resim, (w - cw) / 2, (h - ch) / 2, cw, ch);
        coz(tuval.toDataURL('image/jpeg', 0.8));
      };
      resim.src = okuyucu.result;
    };
    okuyucu.readAsDataURL(dosya);
  });
}

function oyunEklemeFormunuKur() {
  const form = document.getElementById('oyun-ekle-formu');
  if (!form) return;

  if (!aktifKullaniciAdi()) {
    form.hidden = true;
    const uyari = document.createElement('p');
    uyari.className = 'bos-mesaj';
    uyari.innerHTML = 'Oyun eklemek için <a href="giris.html">giriş yap</a> ya da <a href="kayit.html">hesap oluştur</a>.';
    form.parentNode.insertBefore(uyari, form);
    return;
  }

  const dosyaInput = document.getElementById('f-kapak');
  const onizleme = document.getElementById('kapak-onizleme');
  const mesaj = document.getElementById('form-mesaj');
  let kapakVeri = '';

  dosyaInput.addEventListener('change', () => {
    const dosya = dosyaInput.files[0];
    kapakVeri = '';
    onizleme.style.display = 'none';
    if (!dosya) return;
    if (!dosya.type.startsWith('image/')) {
      mesaj.textContent = 'Lütfen bir resim dosyası seç.';
      dosyaInput.value = '';
      return;
    }
    kapagiKucult(dosya)
      .then(veri => {
        kapakVeri = veri;
        onizleme.src = veri;
        onizleme.style.display = 'block';
        mesaj.textContent = '';
      })
      .catch(() => { mesaj.textContent = 'Resim okunamadı, başka bir dosya dene.'; });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();

    const isim = document.getElementById('f-isim').value.trim();
    const yil = parseInt(document.getElementById('f-yil').value, 10);
    const gelistirici = document.getElementById('f-gelistirici').value.trim();
    const tur = document.getElementById('f-tur').value.trim();
    const aciklama = document.getElementById('f-aciklama').value.trim();
    const durum = document.getElementById('f-durum').value;

    if (!isim || !gelistirici || !tur) {
      mesaj.textContent = 'Oyun adı, geliştirici ve tür boş bırakılamaz.';
      return;
    }
    if (isNaN(yil) || yil < 1970 || yil > 2100) {
      mesaj.textContent = 'Çıkış yılı 1970 ile 2100 arasında olmalı.';
      return;
    }
    if (tumOyunlar.some(o => normalize(o.isim) === normalize(isim))) {
      mesaj.textContent = 'Bu isimde bir oyun zaten sitede var.';
      return;
    }

    const oyun = {
      id: 'ozel-' + Date.now(),
      isim: isim,
      kapak: kapakVeri || VARSAYILAN_KAPAK,
      puan: 'Puanlanmadı',
      detay: `${yil} - ${gelistirici}`,
      yil: yil,
      gelistirici: gelistirici,
      tur: tur,
      aciklama: aciklama || 'Bu oyun için açıklama eklenmemiş.',
      ekleyen: aktifKullaniciAdi()
    };

    const liste = ozelOyunlariOku();
    liste.push(oyun);
    if (!depoYaz(OZEL_OYUN_ANAHTAR, liste)) {
      mesaj.textContent = 'Oyun kaydedilemedi. Tarayıcı depolaması dolu olabilir, daha küçük bir kapak dene.';
      return;
    }
    if (durum) durumuKaydet(oyun.id, durum);

    window.location.href = 'game.html?id=' + oyun.id;
  });
}

function normalize(metin) {
  return metin
    .toLocaleLowerCase('tr')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i');
}

function oyunEslesiyorMu(oyun, aranan) {
  if (!aranan) return true;
  return normalize(oyun.isim).includes(aranan);
}

let aramaMetni = '';
let aktifDurum = 'hepsi';
let aktifSiralama = 'puan-yuksek';

function puanSayiya(oyun) {
  const kullanici = kullaniciPuani(oyun.id);
  if (kullanici) return kullanici;
  const sayi = parseFloat(oyun.puan);
  return isNaN(sayi) ? -1 : sayi; 
}

function oyunlariSirala(liste, tur) {
  const durumSirasi = { oynaniyor: 0, tamamlandi: 1, planlaniyor: 2 };
  const kopya = [...liste];
  switch (tur) {
    case 'puan-yuksek': kopya.sort((a, b) => puanSayiya(b) - puanSayiya(a)); break;
    case 'puan-dusuk':  kopya.sort((a, b) => puanSayiya(a) - puanSayiya(b)); break;
    case 'isim-az':     kopya.sort((a, b) => a.isim.localeCompare(b.isim, 'tr')); break;
    case 'isim-za':     kopya.sort((a, b) => b.isim.localeCompare(a.isim, 'tr')); break;
    case 'durum':       kopya.sort((a, b) => durumSirasi[a.durum] - durumSirasi[b.durum]); break;
  }
  return kopya;
}

function kutuphaneyiGuncelle() {
  const hedef = document.getElementById('kutuphane-izgara');
  if (!hedef) return;

  if (!aktifKullaniciAdi()) {
    hedef.innerHTML = '<p class="bos-mesaj">Kütüphaneni görmek için <a href="giris.html">giriş yap</a> ya da <a href="kayit.html">hesap oluştur</a>.</p>';
    return;
  }

  let liste = kutuphaneOyunlari()
    .filter(o => aktifDurum === 'hepsi' || o.durum === aktifDurum)
    .filter(o => oyunEslesiyorMu(o, aramaMetni));

  liste = oyunlariSirala(liste, aktifSiralama);

  if (liste.length === 0) {
    const bosMu = kutuphaneOyunlari().length === 0;
    hedef.innerHTML = bosMu
      ? '<p class="bos-mesaj">Kütüphanen boş. <a href="oyunlar.html">Oyunlar</a> sayfasından bir oyun seçip ekleyebilirsin.</p>'
      : '<p class="bos-mesaj">Aramanızla eşleşen oyun bulunamadı.</p>';
    return;
  }
  kartlariOlustur(liste, 'kutuphane-izgara', 'kutuphane');
}

function kutuphaneFiltreleriniKur() {
  if (!document.getElementById('kutuphane-izgara')) return;

  const sekmeler = document.querySelectorAll('.tab-btn');
  sekmeler.forEach(btn => {
    btn.addEventListener('click', () => {
      sekmeler.forEach(b => b.classList.remove('aktif'));
      btn.classList.add('aktif');
      aktifDurum = btn.dataset.durum;
      kutuphaneyiGuncelle();
    });
  });

  document.getElementById('kutuphane-izgara').addEventListener('click', e => {
    const btn = e.target.closest('.cikar-btn');
    if (!btn) return;
    kutuphanedenCikar(btn.dataset.id);
    kutuphaneyiGuncelle();
  });

  const siralamaSec = document.getElementById('siralama');
  if (siralamaSec) {
    aktifSiralama = siralamaSec.value;
    siralamaSec.addEventListener('change', () => {
      aktifSiralama = siralamaSec.value;
      kutuphaneyiGuncelle();
    });
  }
}

function oyunlarSayfasiniGuncelle() {
  const hedef = document.getElementById('tum-oyunlar-izgara');
  if (!hedef) return;

  const liste = tumOyunlar
    .filter(o => oyunEslesiyorMu(o, aramaMetni))
    .sort((a, b) => a.isim.localeCompare(b.isim, 'tr'));

  const bilgi = document.getElementById('sonuc-bilgi');
  const input = document.querySelector('.arama-input');
  const ham = input ? input.value.trim() : '';
  if (bilgi) {
    bilgi.textContent = ham ? `"${ham}" için ${liste.length} sonuç` : `${liste.length} oyun`;
  }

  if (liste.length === 0) {
    hedef.innerHTML = '<p class="bos-mesaj">Aramanızla eşleşen oyun bulunamadı.</p>';
    return;
  }
  kartlariOlustur(liste, 'tum-oyunlar-izgara', 'genel');
}

function oyunlarSayfasiniKur() {
  if (!document.getElementById('tum-oyunlar-izgara')) return;

  const q = new URLSearchParams(window.location.search).get('q') || '';
  const input = document.querySelector('.arama-input');
  if (input) input.value = q;
  aramaMetni = normalize(q.trim());
  oyunlarSayfasiniGuncelle();
}

function aramaKutusunuKur() {
  const input = document.querySelector('.arama-input');
  const form = document.querySelector('.arama-formu');
  if (!input || !form) return;

  const kendiIzgarasi = !!(document.getElementById('kutuphane-izgara') ||
                           document.getElementById('tum-oyunlar-izgara'));

  const kutu = document.createElement('div');
  kutu.className = 'arama-sonuc';
  form.appendChild(kutu);

  function guncelle() {
    aramaMetni = normalize(input.value.trim());

    if (kendiIzgarasi) {
      kutuphaneyiGuncelle();
      oyunlarSayfasiniGuncelle();
      return;
    }

    kutu.innerHTML = '';
    if (!aramaMetni) {
      kutu.style.display = 'none';
      return;
    }

    const sonuclar = tumOyunlar.filter(o => oyunEslesiyorMu(o, aramaMetni));

    if (sonuclar.length === 0) {
      kutu.innerHTML = '<div class="arama-bos">Sonuç bulunamadı</div>';
    } else {
      sonuclar.slice(0, 6).forEach(oyun => {
        const satir = document.createElement('a');
        satir.href = `game.html?id=${oyun.id}`;
        satir.className = 'arama-satir';
        satir.innerHTML = `
          <img src="${kacis(oyun.kapak)}" alt="">
          <span>${kacis(oyun.isim)}<small>${oyun.yil} · ${kacis(oyun.tur)}</small></span>
        `;
        kutu.appendChild(satir);
      });
    }
    kutu.style.display = 'block';
  }

  input.addEventListener('input', guncelle);

  form.addEventListener('submit', e => {
    if (kendiIzgarasi) e.preventDefault();
  });

  document.addEventListener('click', e => {
    if (!form.contains(e.target)) kutu.style.display = 'none';
  });
  input.addEventListener('keydown', e => {
    if (e.key === 'Escape') kutu.style.display = 'none';
  });
  input.addEventListener('focus', () => {
    if (input.value.trim() && !kendiIzgarasi) guncelle();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  eskiVeriyiTasi();

  kartlariOlustur(populerOyunlar, 'populer-oyunlar', 'genel');
  kartlariOlustur(beklenenOyunlar, 'beklenen-oyunlar', 'genel');

  kutuphaneFiltreleriniKur();
  kutuphaneyiGuncelle();
  oyunlarSayfasiniKur();

  aramaKutusunuKur();
  detaySayfasiniYukle();

  oyunEklemeFormunuKur();
  profilFavoriButonunuKur();
  profiliGuncelle();
});
