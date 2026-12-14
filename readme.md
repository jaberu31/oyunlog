# Oyunlog

Oyunlog, oyunları keşfetmek ve kendi oyun kütüphaneni takip etmek için hazırladığım bir oyun takip sitesidir. Üniversite web projesi olarak HTML, CSS ve JavaScript ile geliştiriliyor.

## Kullanılan Teknolojiler

- HTML5
- CSS3 (Flexbox, medya sorguları)
- JavaScript (DOM, localStorage)

## Dosya Yapısı

```
├── index.html     # Ana sayfa (popüler ve en çok beklenen oyunlar)
├── oyunlar.html   # Tüm oyunlar ve arama sonuçları
├── liste.html     # Kullanıcının oyun kütüphanesi
├── profil.html    # Kullanıcı profili ve favori oyunlar
├── game.html      # Oyun detay şablonu (tek sayfa, tüm oyunlar için)
├── oyun-ekle.html # Yeni oyun ekleme formu
├── giris.html     # Giriş sayfası
├── kayit.html     # Hesap oluşturma sayfası
├── style.css      # Tüm sayfaların ortak stil dosyası
├── app.js         # Oyun verileri ve dinamik içerik kodları
├── auth.js        # Hesap oluşturma, giriş ve çıkış işlemleri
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

### Hafta 6 - Anlık Arama ve Filtreleme
- Üst bardaki arama kutusuna anlık arama eklendi, sonuçlar yazarken açılır listede gösteriliyor.
- `oyunlar.html` sayfasında arama (`?q=`) değerine göre oyunlar filtreleniyor.

### Hafta 7 - localStorage ile Kullanıcı Listesi
- Oyunlar `localStorage` ile kullanıcının kütüphanesine ekleniyor, durumu değiştiriliyor ve çıkarılıyor.
- Detay sayfasına puanlama ve favorilere ekleme özellikleri eklendi.
- `oyun-ekle.html` ile yeni oyun eklenebiliyor, eklenen oyun tarayıcıda saklanıyor.
- Profil istatistikleri (toplam oyun, tamamlanan, oynanan, ortalama puan) kütüphane verisinden hesaplanıyor.

### Hafta 8 - Mobil Uyumluluk, Flexbox ve Tarayıcı Testleri
- Tüm sayfalara `viewport` meta etiketi eklendi.
- `.icerik` sabit 900px genişlikten esnek genişliğe (`max-width`) geçirildi, `box-sizing: border-box` ile taşmalar giderildi.
- Üst bar Flexbox ile yeniden düzenlendi: dar ekranlarda arama kutusu alt satıra geçiyor, menü bağlantıları ve butonlar alt alta sarılıyor.
- Oyun kartları Flexbox ızgarasına alındı, kapak görselleri `aspect-ratio` ile oranını koruyor ve telefonda satır başına 2 kart gösteriliyor.
- Kütüphane sekmeleri ve sıralama menüsü, profil kartı, istatistik kutuları ve oyun detay sayfası 900px ve 600px kırılma noktalarında mobil düzene uyarlandı.
- Dokunmatik ekranlar için yıldız ve buton boyutları büyütüldü.
- Tarayıcı farklarını azaltmak için form elemanlarında `appearance` sıfırlaması, `font-family: inherit` ve `text-size-adjust` eklendi.
- Ek özellik: kütüphane, favoriler ve puanlar hesaba özel hale getirildi. `localStorage` anahtarları kullanıcı adına göre tutuluyor (`oyunlog_kutuphane:kullanici` gibi), giriş yapılmadan liste, profil, oyun ekleme ve oyun detayındaki kütüphane/puan/favori işlemleri kapalı. Siteye eklenen oyunlar ortak kalıyor ve yalnızca ekleyen kullanıcı silebiliyor.
- Üst menüden "Profil" bağlantısı kaldırıldı, profile giriş yapınca görünen kullanıcı adından ulaşılıyor. Giriş yapmadan `liste.html`, `profil.html` ve `oyun-ekle.html` açılırsa kullanıcı `giris.html` sayfasına yönlendiriliyor ve giriş sonrası istediği sayfaya dönüyor. Profil resmi yerine kullanıcı adının ilk harfi gösteriliyor.
- Ek özellik: `giris.html` ve `kayit.html` sayfaları ile hesap oluşturma, giriş ve çıkış eklendi. Kullanıcılar `localStorage` içinde tutuluyor, şifreler SHA-256 ile özetlenerek saklanıyor ve giriş yapınca üst bar kullanıcı adı ile "Çıkış Yap" butonuna dönüşüyor.

## Sonraki Adımlar

- **Hafta 9:** Kod refactoring, GitHub Pages ile yayına alma, dokümantasyon ve sunum.

## Projeyi Çalıştırma

Projeyi indirip `index.html` dosyasını tarayıcıda açmak yeterli. Ek bir kurulum gerekmiyor.
