# Oyunlog

Oyunlog, oyunları keşfetmek ve kendi oyun kütüphaneni takip etmek için hazırladığım bir oyun takip sitesidir. Üniversite web projesi olarak HTML, CSS ve JavaScript ile geliştiriliyor.

## Kullanılan Teknolojiler

- HTML5
- CSS3 (Flexbox)
- JavaScript (DOM manipülasyonu)

## Dosya Yapısı

```
├── index.html     # Ana sayfa (popüler ve en çok beklenen oyunlar)
├── liste.html     # Kullanıcının oyun kütüphanesi
├── profil.html    # Kullanıcı profili ve favori oyunlar
├── game.html      # Oyun detay şablonu (tek sayfa, tüm oyunlar için)
├── style.css      # Tüm sayfaların ortak stil dosyası
├── app.js         # Oyun verileri ve dinamik içerik kodları
└── img/           # Oyun kapak görselleri ve profil resmi
```

## Haftalık İlerleme

### Hafta 1 - Proje Konusu ve Temel İskelet
- Proje konusu belirlendi: oyun takip sitesi (Oyunlog).
- Ana sayfa oluşturuldu.
- `style.css` ile koyu tema iskeleti tasarlandı.
- GitHub reposu kuruldu.

### Hafta 2 - Navigasyon ve Ana Sayfa İçeriği
- Üst navigasyon barı eklendi (Ana Sayfa, Oyunlar, Listem, Profil, Giriş Yap, Hesap Oluştur).
- Üst bara arama çubuğu eklendi.
- Ana sayfaya popüler oyun kapakları ve yeni çıkacak oyunlar listesi yerleştirildi.
- Kapak görselleri yerel olarak (`img/` klasörü) projeye entegre edildi.

### Hafta 3 - Kullanıcı Oyun Takip Sayfası
- `liste.html` sayfasının HTML/CSS tasarımı yapıldı.
- Kütüphane düzeni kuruldu: durum sekmeleri (Tümü, Oynanıyor, Tamamlandı, Planlanıyor), sıralama menüsü ve renkli durum etiketleri.

### Hafta 4 - Profil Sayfası ve Detay Şablonu
- `profil.html` sayfasının HTML/CSS tasarımı yapıldı (profil kartı, istatistik kutuları, favori oyunlar).
- `game.html` oyun detay şablonu hazırlandı (kapak, bilgiler, açıklama, kütüphane durumu menüsü).
- Sayfalar arası navigasyon bağlantıları kuruldu.

### Hafta 5 - JavaScript Entegrasyonu
- `app.js` dosyası oluşturuldu ve tüm sayfalara bağlandı.
- Oyun verileri `tumOyunlar` dizisinde objeler olarak tutuldu (15 oyun: id, isim, kapak, puan, yıl, geliştirici, tür, açıklama, durum).
- `filter` ile veriden popüler, beklenen ve favori oyun listeleri oluşturuldu.
- `kartlariOlustur()` fonksiyonuyla oyun kartları DOM manipülasyonu (`createElement`, `innerHTML`, `appendChild`) ile dinamik olarak ekrana basıldı. Aynı fonksiyon ana sayfada, kütüphane sayfasında ve profilde kullanılıyor.
- `detaySayfasiniYukle()` ile tek bir `game.html` sayfası, adres çubuğundaki `?id=` değerine göre ilgili oyunun bilgilerini gösteriyor.
- Detay sayfasında kütüphane durumu menüsü oyunun gerçek durumuna göre seçili geliyor, geçersiz id için "Oyun bulunamadı" mesajı gösteriliyor.
- Profil sayfasındaki favori oyunlar artık veriden dinamik olarak basılıyor ve detay sayfasına bağlanıyor.

## Sonraki Adımlar

- **Hafta 6:** Üst bardaki arama kutusuna anlık arama ve oyun filtreleme.
- **Hafta 7:** `localStorage` ile kullanıcının oyun listesine ekleme/çıkarma ve profil istatistikleri.
- **Hafta 8:** Mobil uyumluluk, Flexbox düzenlemeleri ve farklı tarayıcılarda test.
- **Hafta 9:** Kod refactoring, GitHub Pages ile yayına alma, dokümantasyon ve sunum.

## Projeyi Çalıştırma

Projeyi indirip `index.html` dosyasını tarayıcıda açman yeterli. Ek bir kurulum gerekmiyor.
