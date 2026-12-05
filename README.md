# 🚀 KODARENA — Lise Kodlama Kulübü Öğrenme, C# Formlar, Arduino & Arena Platformu

**KODARENA**, lise kodlama kulüplerinde sıfırdan başlayanlardan ileri seviyeye kadar herkesin kodlama mantığını, C# nesne yönelimli programlamayı (OOP & Görsel Formlar), Arduino elektroniğini ve 6 farklı dili **oynayarak, AI mentöre sorarak ve yarışarak** öğrenmesi için geliştirilmiş tam kapsamlı kulüp platformudur.

---

## 🤖 OpenRouter AI (Kod Hoca) Nasıl Bağlanır & Nasıl Korunur?

Kod Hoca **OpenRouter Yapay Zeka API** ile entegre çalışır; öğrencinin seviyesine göre (*Başlangıç / Orta / İleri*) sade dille konu anlatır, hata analiz eder ve soru cevaplar.

### API Key Nereye Yapıştırılır?
Proje klasörünün içindeki **`.env`** dosyasını (Not Defteri ile) aç ve ilk satırdaki `OPENROUTER_API_KEY=` kısmına kendi OpenRouter anahtarını yapıştır:

```env
OPENROUTER_API_KEY=sk-or-v1-BURAYA-KENDI-ANAHTARINI-YAPISTIR
OPENROUTER_MODEL=openrouter/free
AI_RATE_LIMIT_PER_5MIN=25
AI_DAILY_LIMIT=300
```

Ardından açık varsa `KODARENA.exe` veya sunucuyu kapatıp tekrar aç.

### 🔒 Başkalarının API Key’ini Çalmaması İçin Güvenlik Önlemleri
- **Sadece Sunucuda Okunur:** API anahtarın tarayıcıya / frontend koduna ASLA gönderilmez; OpenRouter istekleri yalnızca `server/aiService.js` üzerinden yapılır.
- **Dışarıdan İndirme Engeli:** Kulüp Wi-Fi ağındaki veya internetteki başka bir öğrenci `/.env`, `/server`, `/launcher` veya `/package.json` adresine girmeye çalışsa bile sunucu `404` dönerek engeller.
- **Git Koruması:** `.gitignore` dosyası `.env` dosyasını otomatik gizler.
- **Kota ve Spam Koruması:** İstek başına 5 dakikalık hız limiti (`AI_RATE_LIMIT_PER_5MIN=25`) ve günlük toplam istek limiti (`AI_DAILY_LIMIT=300`) vardır.

---

## ⚡ Yerel Başlatma (`KODARENA.exe` — Otomatik Boş Port)

1. Proje klasöründeki **`KODARENA.exe`** dosyasına çift tıkla. *(Bilgisayarda Node.js kurulu olması yeterlidir.)*
2. Port `3001` meşgulse launcher **otomatik olarak boş port (`3002`, `3003`...)** bulur, `EADDRINUSE` çökmesi yaşamaz!
3. **Okul / Kulüp Wi-Fi Ağında Çok Oyunculu Oynamak İçin:**
   - Konsolda görünen Wi-Fi/LAN adresini (örn. `http://192.168.1.42:3001`) arkadaşlarınla paylaş.

---

## 🌐 Başkalarının Linkle Kullanması İçin Buluta Yayınlama (Deploy)

KODARENA artık **tek tıkla buluta deploy edilmeye hazır (`render.yaml`)**! Bilgisayarın kapalıyken bile arkadaşların veya diğer okullar link üzerinden girebilir:

1. Bu klasörü **`.env` dosyası hariç** (`.gitignore` otomatik hariç tutar) kendi **GitHub** depona yükle.
2. [Render.com](https://render.com) veya [Railway.app](https://railway.app) üzerinde ücretsiz hesap aç:
   - **Render.com:** *New + → Blueprint* (veya *Web Service*) seçip GitHub deponu bağla. `render.yaml` otomatik algılanır (`Build: npm install && npm run build`, `Start: npm start`).
   - **Environment Variables** bölümüne yalnızca Render panelinden **`OPENROUTER_API_KEY`** değişkenini gizli (Secret) olarak ekle.
3. Deploy bitince sana `https://kodarena-xxx.onrender.com` gibi bir link verilir — herkesle paylaşabilirsin!

---

## ✨ Modüller ve Yenilikler

1. **🦉 Akademi (8 Ünite · 31 Ders):** Üst menüdeki dil ve seviye seçiciyle anlık senkronize olur; Canlı Lab içinde **⌨️ Terminal Girdisi (`stdin`)** destekler.
2. **🖥️ C# WinForms & OOP Tasarım Stüdyosu (`C# Formlar`):**
   - Varsayılan olarak **Boş Form (`Form1.cs`)** açılır; E-Okul, Tuşlu Hesap Makinesi, Kalıtım ve Kantin POS şablonları üst şeritten yüklenebilir.
   - **14 Araçlı Araç Kutusu:** `Button`, `Label`, `TextBox`, `RichTextBox`, `CheckBox`, `RadioButton`, `ListBox`, `ComboBox`, `NumericUpDown`, `TrackBar`, `DateTimePicker`, `ProgressBar`, `PictureBox`, `GroupBox`.
   - Tasarım modunda **herhangi bir kontrole çift tıklayınca** doğrudan C# olay (`_Click`, `_TextChanged`, `_CheckedChanged`, `_SelectedIndexChanged`, `_ValueChanged`) kodu açılır!
3. **🔌 Arduino Etkileşimli Devre & Kablolama Laboratuvarı (`Arduino`):**
   - Tinkercad/Wokwi tarzında bileşen ekle, sürükle ve pin noktalarına tıklayarak renkli jumper kablolarla Arduino Uno pinlerine (`D2–D13`, `A0–A5`, `5V`, `GND`) bağla!
4. **🎯 Kendini Dene (40+ Görev & AlgoLeague Soruları):**
   - Çömez'den Efsane'ye **Faktöriyel**, **EBOB**, **AlgoLeague Aralık Toplamı (Prefix Sum)**, **İkili Arama (Binary Search)**, **Kadane Maksimum Alt Dizi**, **Greedy Bozuk Para**, **Sliding Window** görevleri + 16 soruluk Seviye Tespit Sınavı + Özel Terminal Girdisi (`stdin`) deneme alanı.
5. **🎮 5 Seçkin Kodlama Oyunu & ⚔️ Çok Oyunculu Arena:** Kurulumsuz 6 dilde gerçek zamanlı kule savunma, bomba imha, labirent, hata avı ve veri bandı + LAN/Online yarışmalar.
