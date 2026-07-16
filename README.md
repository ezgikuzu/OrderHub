# softITo 3. DÖNEM BİLİŞİM GÜVENLİĞİ MİMARİSİ BİTİRME PROJESİ RAPORU

## OrderFlow: Rol Tabanlı Kurumsal İş Akışı ve Lojistik Yönetim Sistemi

<div align="center">
  <img width="800" height="320" alt="OrderFlow Logo" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" style="border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.08);" />
</div>

---

### PROJE KÜNYESİ
* **Proje Adı:** OrderFlow İş ve Dağıtım Yönetim Sistemi
* **Geliştirici:** Ezgi
* **Dönem:** 3. Dönem Bitirme Projesi
* **Eğitim Kurumu:** softITo Yazılım Bilişim Akademisi
* **Konum:** İstanbul, Türkiye
* **Tarih:** Ekim, 2025

---

### İÇİNDEKİLER

* **1. GİRİŞ**
  * 1.1. Projenin Amacı ve Önemi
  * 1.2. Projenin Hedef Kitlesi
  * 1.3. Proje Kısıtları ve Sınırları
* **2. MATERYAL VE YÖNTEM**
  * 2.1. Ön Uç (Frontend) Teknolojileri
    * 2.1.1. React 19 Mimarisi
    * 2.1.2. Vite Derleme Motoru
    * 2.1.3. TypeScript Kullanımı
  * 2.2. Arayüz ve Tasarım Standartları
    * 2.2.1. Tailwind CSS v4 Entegrasyonu
    * 2.2.2. Lucide React İkonografisi
    * 2.2.3. Gece Modu (Dark Mode) ve Custom Variant Yapılandırması
    * 2.2.4. Premium Glassmorphism Tasarım İlkeleri
  * 2.3. Veri Yönetimi ve Kalıcılık
    * 2.3.1. LocalStorage Serializasyonu
    * 2.3.2. Durum Yönetimi (State Management)
* **3. SİSTEM MİMARİSİ VE ROL TABANLI ERİŞİM DENETİMİ (RBAC)**
  * 3.1. Rol Matrisi ve Erişim Kısıtlamaları
  * 3.2. Giriş Kimlik Doğrulama Süreci
* **4. UYGULAMA BİLEŞENLERİ VE DETAYLI MODÜL ANALİZİ**
  * 4.1. Ana Uygulama Modülü (`App.tsx`)
  * 4.2. Kimlik Doğrulama Ekranı (`LoginView.tsx`)
  * 4.3. Navigasyon ve Kontrol Panelleri (`Sidebar.tsx`, `Header.tsx`)
  * 4.4. Kontrol Paneli (`DashboardView.tsx`)
  * 4.5. Müşteri Yönetimi (`CustomersView.tsx`)
  * 4.6. Teklif Yönetimi (`QuotationsView.tsx`)
  * 4.7. Sipariş Yönetimi (`OrdersView.tsx`)
  * 4.8. Finans ve Ödeme Takibi (`PaymentsView.tsx`)
  * 4.9. Lojistik ve Teslimat Takibi (`DeliveriesView.tsx`)
  * 4.10. Operasyonel Takvim (`CalendarView.tsx`)
  * 4.11. Analizler ve Raporlama (`ReportingView.tsx`)
  * 4.12. Sistem Etkinlik Günlüğü (`ActivityLogView.tsx`)
  * 4.13. Ortak Ekleme Modalı (`CreateNewModal.tsx`)
* **5. KURULUM VE ÇALIŞTIRMA TALİMATLARI**
  * 5.1. Gereksinimler
  * 5.2. Projenin Çalıştırılması
  * 5.3. Test Kullanıcı Bilgileri
  * 5.4. Projenin Derlenmesi (Build)
* **6. SONUÇ VE GELECEK PLANLAR**
* **7. KAYNAKÇA**

---

### 1. GİRİŞ

#### 1.1. Projenin Amacı ve Önemi
Günümüz iş dünyasında süreçlerin dijitalleştirilmesi, operasyonel hız ve doğruluğu artıran en önemli faktördür. **OrderFlow**, kurumsal firmaların satış tekliflerinden teslimat anına kadar olan tüm iş adımlarını tek bir ekran üzerinden koordine edebilmesi amacıyla geliştirilmiş bütünleşik bir ERP (Kurumsal Kaynak Planlaması) simülasyonudur. Proje, departmanlar arasındaki koordinasyonu güçlendirmek ve süreçlerin şeffaf bir şekilde denetlenmesini sağlamak amacıyla rol tabanlı erişim yetkilendirmesi (RBAC) ile tasarlanmıştır.

#### 1.2. Projenin Hedef Kitlesi
Uygulama; satış ekipleri, muhasebe uzmanları, depo ve lojistik yöneticileri ile genel yöneticilerden (Admin) oluşan geniş bir kullanıcı kitlesine hitap eder. Her kullanıcı grubu, yalnızca kendi görev alanı ile ilgili sayfaları görüntüleyerek bilgi kirliliğinden uzak, sadeleştirilmiş bir çalışma alanına sahip olur.

#### 1.3. Proje Kısıtları ve Sınırları
* **İstemci Odaklı Çalışma:** Projede herhangi bir fiziksel arka uç (Backend) sunucusu ve SQL/NoSQL veritabanı kurulmamıştır. Tüm işlemler istemci tarayıcısında gerçekleşir.
* **Statik Kimlik Doğrulama:** Güvenlik katmanı, departmanlar için belirlenmiş statik roller ve bu rollere özel şifre kutuları ile simüle edilmiştir. 
* **Simüle Telemetri Verileri:** Dağıtım ekranındaki GPS harita hareketleri ve durum ilerletme simülatörü algoritmik olarak anlık tetiklenmektedir.

---

### 2. MATERYAL VE YÖNTEM

#### 2.1. Ön Uç (Frontend) Teknolojileri

##### 2.1.1. React 19 Mimarisi
Proje, React kütüphanesinin en güncel sürümü olan **React 19** tabanlı bileşen mimarisiyle geliştirilmiştir. Fonksiyonel bileşenler, React Hook'ları (`useState`, `useEffect`, `useMemo`) ile yönetilerek sayfa içi durum güncellemelerinin minimum kaynak tüketimiyle anında DOM'a yansıtılması sağlanmıştır.

##### 2.1.2. Vite Derleme Motoru
Uygulama, geleneksel derleyicilere oranla çok daha hızlı modül sıcak yüklemesi (HMR) ve optimize edilmiş üretim derlemeleri sunan **Vite** mimarisi üzerine kurulmuştur. Bu sayede dosya değişiklikleri milisaniyeler seviyesinde tarayıcıda güncellenmektedir.

##### 2.1.3. TypeScript Kullanımı
Kod güvenliği ve sürdürülebilirlik amacıyla tüm veri modelleri, parametre tipleri ve fonksiyon imzaları **TypeScript** ile katı kurallara (Strict Mode) bağlı kalınarak tiplendirilmiştir. Bu sayede runtime (çalışma zamanı) hataları geliştirme aşamasında önlenmiştir.

#### 2.2. Arayüz ve Tasarım Standartları

##### 2.2.1. Tailwind CSS v4 Entegrasyonu
CSS yazım yükünü azaltmak ve bileşen düzeyinde özelleştirilebilir tasarımlar oluşturmak için **Tailwind CSS v4** tercih edilmiştir. Bu sürümün getirdiği modern CSS tabanlı tema özelleştirme mekanizmaları kullanılarak temiz ve performanslı bir stil dosyası oluşturulmuştur.

##### 2.2.2. Lucide React İkonografisi
Kullanıcı deneyimini güçlendirmek amacıyla uygulama genelinde minimalist ve vektörel bir simge seti sunan **Lucide React** entegre edilmiştir. Simgeler, renk geçişleri ve animasyonlar ile uyumlu bir şekilde konumlandırılmıştır.

##### 2.2.3. Gece Modu (Dark Mode) ve Custom Variant Yapılandırması
Tailwind v4'ün seçici tabanlı karanlık mod desteğini devreye almak amacıyla `src/index.css` dosyasında `@custom-variant dark (&:where(.dark, .dark *));` yapılandırması uygulanmıştır. Bu sayede kullanıcının seçimine göre tüm ekran renkleri anında derin gece tonlarına (`#090d16`) uyarlanabilmektedir.

##### 2.2.4. Premium Glassmorphism Tasarım İlkeleri
Uygulama arayüzünde modern tasarım akımlarından biri olan **Glassmorphism** (cam efekti) uygulanmıştır. Yarı geçirgen arka planlar (`bg-white/80`, `bg-slate-900/80`), hafif gölgeler (`shadow-lg`), ince kenarlıklar (`border-slate-200/50`) ve bulanıklaştırma filtreleri (`backdrop-blur-md`) ile kullanıcılara üst düzey bir kurumsal panel hissi verilmiştir.

#### 2.3. Veri Yönetimi ve Kalıcılık

##### 2.3.1. LocalStorage Serializasyonu
Uygulamada oluşturulan yeni müşteriler, teklifler, siparişler, ödemeler, kargo sevkiyatları ve sistem logları JSON formatına dönüştürülerek (Serialize) tarayıcının yerel depolama alanına (`localStorage`) kaydedilir. Bu sayede sayfa yenilendiğinde veriler kaybolmaz.

##### 2.3.2. Durum Yönetimi (State Management)
Uygulama genelinde durumlar `App.tsx` dosyasında merkezi olarak yönetilir. Veri tablosu güncellemeleri, modal açılışları ve arama filtreleri alt bileşenlere React Propları aracılığıyla aktarılarak tek yönlü veri akışı (Single Source of Truth) prensibine uyulmuştur.

---

### 3. SİSTEM MİMARİSİ VE ROL TABANLI ERİŞİM DENETİMİ (RBAC)

#### 3.1. Rol Matrisi ve Erişim Kısıtlamaları
Sistem güvenliği ve departman kısıtlamaları çerçevesinde rollerin görebileceği sayfalar aşağıdaki matris ile sınırlandırılmıştır:

| Modül / Ekran | Yönetici (Admin) | Satış (Sales) | Muhasebe (Accounting) | Depo (Warehouse) |
| :--- | :---: | :---: | :---: | :---: |
| Kontrol Paneli (Dashboard) | Evet | Evet | Evet | Evet |
| Müşteriler (Customers) | Evet | Evet | Evet | Hayır |
| Teklifler (Quotations) | Evet | Evet | Hayır | Hayır |
| Siparişler (Orders) | Evet | Evet | Evet | Evet |
| Ödemeler (Payments) | Evet | Hayır | Evet | Hayır |
| Teslimatlar (Deliveries) | Evet | Hayır | Hayır | Evet |
| Takvim (Calendar) | Evet | Evet | Evet | Hayır |
| Raporlar (Reports) | Evet | Hayır | Evet | Hayır |
| Etkinlik Günlüğü (Audit Logs) | Evet | Hayır | Hayır | Hayır |

#### 3.2. Giriş Kimlik Doğrulama Süreci
Kullanıcı giriş ekranına ulaştığında 4 rol kartından birini seçmek zorundadır. Rol kartı seçildikten sonra ilgili rol için tanımlanmış statik şifre istenir. Şifre doğrulama işlemi tamamen tarayıcı tarafında doğrulanıp, başarılı olması durumunda LocalStorage'a `orderflow_logged_in: "true"` anahtarı yazılarak çalışma alanına geçiş hakkı tanınır. Yanlış şifre girişlerinde sarsıntı (shake) efekti ile kullanıcı uyarılır.

---

### 4. UYGULAMA BİLEŞENLERİ VE DETAYLI MODÜL ANALİZİ

#### 4.1. Ana Uygulama Modülü (`App.tsx`)
Uygulamanın kalbini oluşturur. Sistem durumlarını (States) barındırır, LocalStorage okuma/yazma işlemlerini koordine eder ve aktif sekmeye göre ilgili alt görünümü çağırır. Ayrıca sistem genelinde çalışan özel tasarlanmış **Alert Modal** sistemini barındırarak tarayıcının standart `alert()` pencerelerini engeller.

#### 4.2. Kimlik Doğrulama Ekranı (`LoginView.tsx`)
Aydınlık ve karanlık mod seçimi sunan, 4 departman üyesinin fotoğrafları ve unvanlarıyla listelendiği interaktif giriş arayüzüdür. Şifre gizleme/gösterme özelliği ve şifre ipuçları tamamen Türkçe olarak tasarlanmıştır.

#### 4.3. Navigasyon ve Kontrol Panelleri (`Sidebar.tsx`, `Header.tsx`)
* **Sidebar:** Kullanıcının rolüne göre menü öğelerini dinamik olarak filtreler. Alt kısmında yer alan **Ayarlar** ve **Destek** sekmeleri aktif tab durumunu yönetir.
* **Header:** Evrensel arama çubuğunu barındırır. Rol değiştirme dropdown menüsü, gelen sistem bildirimleri kutusu ve profil kartını içerir. Başka bir role geçildiğinde güvenlik gereği otomatik çıkış (logout) tetiklenir.

#### 4.4. Kontrol Paneli (`DashboardView.tsx`)
Kurumsal performansın anlık özetidir. Toplam müşteri, aktif sipariş, bekleyen teklif, tahsil edilecek tutar ve aktif sevkiyat sayılarını gösteren interaktif kartları içerir. **Gelir Akışı Grafiği** ile son 6 aylık veya 1 yıllık mali durumu gösterir. Grafik barları, Tailwind CSS v4 arındırma (purge) işleminden etkilenmemesi için inline yükseklik değerleri ile çizilmiştir.

#### 4.5. Müşteri Yönetimi (`CustomersView.tsx`)
Müşteri profillerinin listelendiği, arandığı ve yönetildiği sayfadır. Her müşterinin vergi dairesi, vergi numarası gibi kurumsal bilgileri yan çekmecede (detail drawer) gösterilir. Müşteri silme işlemleri için özel tasarlanmış bir silme onay modalı tetiklenir.

#### 4.6. Teklif Yönetimi (`QuotationsView.tsx`)
Tekliflerin Taslak, Onay Bekliyor, Onaylandı, Reddedildi ve Süresi Dolan durumlarına göre sekmeli olarak filtrelendiği alandır. Teklif onaylandığında tek tuşla **aktif müşteri siparişine**, **cari ödeme faturasına** ve **lojistik kargo kaydına** otomatik dönüştürülür. Profesyonel PDF şablonunda fatura çıktısı alma desteği sunar.

#### 4.7. Sipariş Yönetimi (`OrdersView.tsx`)
Siparişlerin liste veya **Kanban Kart** görünümüyle takip edildiği modüldür. Kanban panolarında sipariş durumları (Yeni, Hazırlanıyor, Sevk Edildi, vb.) sürükle-bırak hissi verecek şekilde tasarlanmış olup, öncelik derecelerine (Düşük, Orta, Yüksek) göre etiketlenir.

#### 4.8. Finans ve Ödeme Takibi (`PaymentsView.tsx`)
Toplam ciro, tahsil edilen ve kalan alacak bakiyelerini gösteren finansal özet modülüdür. Tabloda ödeme yöntemleri (Havale, Kredi Kartı, Nakit) gösterilir. "Ödemeyi Tahsil Et / Kaydet" butonuna tıklandığında açılan formda bakiye tahsilatı anında gerçekleştirilerek sistem geneline kaydedilir.

#### 4.9. Lojistik ve Teslimat Takibi (`DeliveriesView.tsx`)
Dağıtımdaki kargo araçlarının telemetri durumlarının Austin, TX haritası üzerinden sinyal vericilerle takip edildiği lojistik ekranıdır. Enlem ve boylam koordinatları JavaScript interval fonksiyonu ile rastgele titreştirilerek canlı takip hissi pekiştirilmiştir. "Sonraki Durak Aşamasını Simüle Et" butonu ile paketlerin teslimat aşamaları simüle edilir.

#### 4.10. Operasyonel Takvim (`CalendarView.tsx`)
Ocak - Aralık ayları arasındaki tüm teslimat vadelerini, fatura ödeme günlerini, sipariş tarihleri ve teklif son günlerini tek bir takvim matrisi üzerinde listeleyen operasyonel zaman çizelgesidir. Seçilen güne tıklandığında o güne ait görevler yan panelde listelenir.

#### 4.11. Analizler ve Raporlama (`ReportingView.tsx`)
Şirketin en çok harcama yapan müşterilerini, en çok ciro getiren ürünlerini ve aylık sipariş hacimlerini karşılaştıran detaylı raporlama ve veri analiz ekranıdır.

#### 4.12. Sistem Etkinlik Günlüğü (`ActivityLogView.tsx`)
Sistem üzerinde yapılan tüm işlemlerin (kullanıcı giriş/çıkışları, yeni veri ekleme, durum güncellemeleri, fatura tahsilatları) kim tarafından ve ne zaman yapıldığını gösteren, filtreleme ve arama desteği sunan güvenlik denetim (audit trail) günlüğüdür.

#### 4.13. Ortak Ekleme Modalı (`CreateNewModal.tsx`)
Sidebar üzerindeki "Yeni Ekle" butonuna basıldığında açılan; yeni müşteri, yeni teklif, yeni sipariş, yeni ödeme ve sevk kayıtlarını tek bir form yapısından oluşturabilen ortak bileşendir. Zorunlu alan doğrulamaları tamamen Türkçe hata mesajları ile denetlenir.

---

### 5. KURULUM VE ÇALIŞTIRMA TALİMATLARI

#### 5.1. Gereksinimler
* Bilgisayarınızda **Node.js** (Sürüm 18 veya üzeri) kurulu olmalıdır.
* Komut satırı (Terminal/PowerShell) erişimi.

#### 5.2. Projenin Çalıştırılması
1. Proje klasörünü bilgisayarınıza indirin veya klonlayın.
2. Terminal üzerinden proje klasörünün içine girin.
3. Gerekli kütüphaneleri kurmak için aşağıdaki komutu çalıştırın:
   ```bash
   npm install
   ```
4. Geliştirme sunucusunu başlatmak için:
   ```bash
   npm run dev
   ```
5. Tarayıcınızda `http://localhost:3000` adresini açarak uygulamayı test edebilirsiniz.

#### 5.3. Test Kullanıcı Bilgileri
Sistemdeki rollere giriş yapmak için aşağıdaki kimlik bilgilerini kullanabilirsiniz:

* **Yönetici (Admin):**
  * Kullanıcı Kartı: Alex Rivera (Ops Manager)
  * Şifre: `admin`
* **Satış Temsilcisi (Sales):**
  * Kullanıcı Kartı: Sarah Jenkins (Sales Executive)
  * Şifre: `sales`
* **Muhasebe Sorumlusu (Accounting):**
  * Kullanıcı Kartı: Emma Stone (Financial Controller)
  * Şifre: `accounting`
* **Depo Sorumlusu (Warehouse):**
  * Kullanıcı Kartı: Marcus Thorne (Logistics Manager)
  * Şifre: `warehouse`

#### 5.4. Projenin Derlenmesi (Build)
Uygulamayı optimize edilmiş statik HTML, CSS ve JS paketleri halinde derlemek ve canlı sunucuya aktarmak için:
```bash
npm run build
```
Derleme sonucunda oluşan dosyalar projenin ana dizinindeki `/dist` klasöründe yer alacaktır.

---

### 6. SONUÇ VE GELECEK PLANLAR
Bu bitirme çalışmasında, modern web teknolojileri (React 19, Vite, Tailwind v4) kullanılarak son derece şık, responsive ve kararlı çalışan rol tabanlı bir ERP arayüzü başarıyla hayata geçirilmiştir. Projede yerel tarayıcı depolama alanları verimli kullanılmış, karanlık mod ve Türkçe dil destekleri sorunsuz çalışacak şekilde yapılandırılmıştır.

**Gelecekte Eklenebilecek Özellikler:**
* **RESTful API ve Veritabanı Entegrasyonu:** Tarayıcı LocalStorage'ı yerine PostgreSQL veya MongoDB tabanlı bir veri tabanı ile gerçek zamanlı veri kaydı.
* **JWT ve OAuth Güvenlik Katmanı:** Gerçek şifreleme algoritmaları kullanan oturum açma ve token doğrulama sistemi.
* **Gelişmiş Raporlama İhracatı:** Raporların sadece CSV değil, PDF ve Excel (XLSX) formatlarında da dışa aktarılabilmesi.

---

### 7. KAYNAKÇA
* [1] React 19 Resmi Dokümantasyon Portalı: https://react.dev
* [2] Vite.js Derleme Motoru ve Geliştirici Kılavuzu: https://vite.dev
* [3] Tailwind CSS v4 Yeni Özellikler ve Tema Yönetimi: https://tailwindcss.com
* [4] Lucide İkon Seti ve Kullanım Yöntemleri: https://lucide.dev
* [5] Web Depolama API Kılavuzu (MDN Web Docs): https://developer.mozilla.org
