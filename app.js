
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

const populerOyunlar = tumOyunlar.filter(o => ["gta5", "rdr2", "elden-ring", "botw", "hollow-knight", "gow", "portal2", "cyberpunk2077", "spiderman"].includes(o.id));
const beklenenOyunlar = tumOyunlar.filter(o => ["gta6", "metro2039", "re-veronica"].includes(o.id));
const favoriOyunlar = tumOyunlar.filter(o => ["yakuza0", "p3r", "nier"].includes(o.id));

function puanGoster(oyun) {
  return oyun.puan.includes('/') ? `★ ${oyun.puan}` : oyun.puan;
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
        <a href="game.html?id=${oyun.id}"><img src="${oyun.kapak}" alt="${oyun.isim}"></a>
        <h3><a href="game.html?id=${oyun.id}">${oyun.isim}</a></h3>
        <span class="durum-etiket ${oyun.durum}">${oyun.durumMetin}</span>
        <p>Puan: ${puanGoster(oyun)}</p>
      `;
    } else {
      oyunDiv.innerHTML = `
        <a href="game.html?id=${oyun.id}"><img src="${oyun.kapak}" alt="${oyun.isim}"></a>
        <h3><a href="game.html?id=${oyun.id}">${oyun.isim}</a></h3>
        <p>${oyun.detay}</p>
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
    metaEl.innerHTML = `<strong>Çıkış Yılı:</strong> ${secilenOyun.yil} | <strong>Geliştirici:</strong> ${secilenOyun.gelistirici} | <strong>Tür:</strong> ${secilenOyun.tur}`;
  }

  const durumSec = document.getElementById('durum-sec');
  if (durumSec) {
    if (!secilenOyun.durum) {
      const secenek = document.createElement('option');
      secenek.value = '';
      secenek.textContent = 'Kütüphanede Değil';
      durumSec.prepend(secenek);
      durumSec.value = '';
    } else {
      durumSec.value = secilenOyun.durum;
    }
  }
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

  let liste = tumOyunlar
    .filter(o => o.durum)
    .filter(o => aktifDurum === 'hepsi' || o.durum === aktifDurum)
    .filter(o => oyunEslesiyorMu(o, aramaMetni));

  liste = oyunlariSirala(liste, aktifSiralama);

  if (liste.length === 0) {
    hedef.innerHTML = '<p class="bos-mesaj">Aramanızla eşleşen oyun bulunamadı.</p>';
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
          <img src="${oyun.kapak}" alt="">
          <span>${oyun.isim}<small>${oyun.yil} · ${oyun.tur}</small></span>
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
  kartlariOlustur(populerOyunlar, 'populer-oyunlar', 'genel');
  kartlariOlustur(beklenenOyunlar, 'beklenen-oyunlar', 'genel');
  kartlariOlustur(favoriOyunlar, 'favori-oyunlar', 'genel');

  kutuphaneFiltreleriniKur();
  kutuphaneyiGuncelle();
  oyunlarSayfasiniKur();

  aramaKutusunuKur();
  detaySayfasiniYukle();
});
