# Cursor Canlı Demo Prompt Seti

Bu dosya, **AI Agentlarla Yazılım Geliştirme** eğitimi sırasında kullanılacak hazır promptları içerir.

## Kullanım İlkeleri

- Promptları sırayla kullan.
- Agent'a tüm uygulamayı tek seferde yaptırma.
- Önce inceleme, sonra planlama, ardından küçük uygulama adımları kullan.
- Her uygulama adımından sonra diff ve test kontrolü yap.
- Agent yeni paket eklemek isterse önce gerekçe istemeden onaylama.
- Agent'ın “tamamlandı” ifadesini doğrulama olarak kabul etme.
- Canlı demo sırasında uzun çıktıları tamamen okuma; kritik varsayım, plan ve değişiklikleri göster.

## Prompt Yapısı

Her görev mümkün olduğunca şu beş bileşeni içermeli:

1. **Amaç**
2. **Mevcut bağlam**
3. **Teknik ve kapsam kısıtları**
4. **Kabul kriterleri**
5. **Çalışma biçimi**

---

# Bölüm 1 — Repository Analizi ve Planlama

## Prompt 1 — Repository'yi İncele

### Slaytta Gösterilecek Kısa Sürüm

```text
Bu repository'yi henüz değiştirme.

Proje yapısını, kullanılan teknolojileri, mevcut özellikleri ve eksik katmanları incele. Ardından geliştirme için sıralı bir plan paylaş.
```

### Canlı Demoda Kullanılacak Tam Sürüm

```text
Bu repository'yi henüz değiştirme ve terminalde proje durumunu etkileyen bir komut çalıştırma.

Aşağıdaki başlıklarda inceleme yap:

1. Kullanılan framework, dil ve temel bağımlılıklar
2. App Router altındaki route ve layout yapısı
3. Mevcut sayfalar, bileşenler ve yardımcı dosyalar
4. Authentication veya Supabase ile ilgili hazır altyapı
5. Görev yönetimi için mevcut ve eksik parçalar
6. Environment variable kullanımı
7. Test, lint, typecheck ve build komutları
8. Güvenlik açısından dikkat edilmesi gereken noktalar
9. Uygulamanın geliştirilmesi sırasında değişmesi muhtemel dosyalar

Çıktıyı şu formatta ver:

- Mevcut teknik yapı
- Hazır olan özellikler
- Eksik olan özellikler
- Riskler ve belirsizlikler
- Önerilen geliştirme sırası
- İlk uygulanması gereken küçük görev

Kod değiştirme. Yeni paket önerirsen neden gerekli olduğunu ayrıca belirt.
```

### Beklenen Çıktı

- Repository'nin doğru teknik özeti
- Hazır ve eksik alanların ayrılması
- Supabase, authentication, görev işlemleri, AI özelliği ve deployment sıralaması
- İlk küçük uygulama görevinin tanımlanması

### Kontrol Soruları

- Agent repository'de olmayan bir dosya veya özellik varsaydı mı?
- Yeni bir kütüphane eklemeyi gereksiz yere önerdi mi?
- Güvenlik ve doğrulama adımlarını plana ekledi mi?

---

## Prompt 2 — Uygulama Planı Hazırla

### Slaytta Gösterilecek Kısa Sürüm

```text
Mevcut repository yapısını koruyarak uygulama planı oluştur. Değişecek dosyaları, bağımlılıkları, riskleri ve her adımın doğrulama yöntemini belirt. Henüz kod yazma.
```

### Canlı Demoda Kullanılacak Tam Sürüm

```text
Repository analizine dayanarak uygulama planı hazırla.

Hedef uygulama:

- Kullanıcı giriş yapabilmeli.
- Kullanıcı yalnızca kendi görevlerini görebilmeli.
- Kullanıcı görev oluşturabilmeli.
- Kullanıcı görevi tamamlandı olarak işaretleyebilmeli.
- Kullanıcı kısa görev girdisini AI ile yapılandırılmış göreve dönüştürebilmeli.
- Uygulama GitHub üzerinden Vercel'e deploy edilebilmeli.

Kısıtlar:

- Mevcut Next.js App Router ve TypeScript yapısını koru.
- Hazır Supabase altyapısını kullan.
- Yeni authentication kütüphanesi ekleme.
- API anahtarlarını client-side koda gönderme.
- Büyük ve toplu bir değişiklik planlama.
- Her adımı bağımsız olarak test edilebilir tut.
- Yeni paket gerekiyorsa önce gerekçe ve alternatifleri yaz.
- Henüz kod değiştirme.

Planı şu tabloyla ver:

| Adım | Amaç | Değişecek Dosyalar | Risk | Doğrulama | Geri Dönüş Noktası |

En sonda yalnızca ilk adım için ayrıntılı uygulama önerisi paylaş.
```

### Beklenen Çıktı

- Küçük, sıralı ve doğrulanabilir adımlar
- Değişecek dosyaların önceden belirtilmesi
- Her adım için test veya manuel doğrulama yöntemi
- Geri dönüş noktalarının düşünülmesi

---

## Prompt 3 — Planı Eleştirel İncele

```text
Hazırladığın planı henüz uygulama.

Planı kıdemli bir yazılım geliştirici ve güvenlik gözden geçiren kişi gibi eleştir.

Şunları kontrol et:

- Gereksiz teknoloji veya paket var mı?
- Adımlar yanlış sırada mı?
- Authentication ve authorization birbirine karıştırılmış mı?
- RLS veya kullanıcı veri izolasyonu eksik mi?
- API anahtarları açısından risk var mı?
- Model çıktısının doğrulanması eksik mi?
- Test ve geri dönüş adımları yeterli mi?
- 20 dakikalık canlı demo için fazla geniş bir görev var mı?

Sonuçta:

1. Bulduğun sorunları yaz.
2. Planı daha küçük adımlara böl.
3. Canlı demoda uygulanacak minimum kapsamı belirt.
4. Henüz kod değiştirme.
```

---

# Bölüm 2 — Hazır Supabase ve Authentication Altyapısı

## Prompt 4 — Hazır Supabase Altyapısını İncele

### Slaytta Gösterilecek Kısa Sürüm

```text
Hazır Supabase ve authentication dosyalarını incele. Bağlantının nasıl çalıştığını, eksik uygulama katmanını ve güvenlik risklerini açıkla. Henüz kod değiştirme.
```

### Canlı Demoda Kullanılacak Tam Sürüm

```text
Repository'deki mevcut Supabase ve authentication altyapısını incele. Henüz kod değiştirme.

Şunları belirle:

1. Supabase browser client nerede oluşturuluyor?
2. Supabase server client veya server-side yardımcıları var mı?
3. Environment variable isimleri doğru ve tutarlı mı?
4. Login formu veya authentication arayüzü hazır mı?
5. Oturum bilgisi hangi katmanda okunuyor?
6. Korumalı route veya redirect davranışı var mı?
7. Kullanıcı kimliği görev sorgularına nasıl aktarılmalı?
8. Service role key istemeden client-side kodda kullanılıyor mu?
9. Cookie veya session yönetiminde eksik bir parça var mı?

Çıktıyı şu şekilde ver:

- Hazır altyapı
- Eksik bağlantı
- Güvenlik riskleri
- Uygulanacak en küçük görev
- Değişmesi beklenen dosyalar

Kod değiştirme.
```

---

## Prompt 5 — Authentication Bağlantısını Tamamla

```text
Amaç:
Önceden hazırlanmış Supabase authentication altyapısını mevcut Next.js uygulamasına bağlamak.

Mevcut bağlam:
- Supabase projesi ve environment variable'lar hazır.
- Mevcut Supabase yardımcı dosyalarını kullanmalısın.
- Authentication sıfırdan kurulmayacak.
- Yeni authentication kütüphanesi eklenmeyecek.

Beklenen davranış:
- Kullanıcı email ve parola ile giriş yapabilmeli.
- Başarılı girişten sonra görevler sayfasına yönlendirilmeli.
- Oturum açmamış kullanıcı görevler sayfasına giderse login sayfasına yönlendirilmeli.
- Kullanıcı çıkış yapabilmeli.
- Hata ve loading durumları kullanıcıya gösterilmeli.

Kısıtlar:
- Yalnızca bu görevin gerektirdiği dosyaları değiştir.
- Yeni paket ekleme.
- Service role key kullanma.
- Secret değerleri loglama.
- Hazır UI yapısını mümkün olduğunca koru.
- İlgisiz refactor yapma.

Çalışma biçimi:
1. Önce değiştireceğin dosyaları ve yaklaşımını yaz.
2. Onay beklemeden yalnızca bu görevi uygula.
3. Uygulama sonrasında değişen dosyaları özetle.
4. `npm run typecheck` ve `npm run lint` çalıştır.
5. Başarısız komutları gizleme; hata mesajını ve olası nedeni raporla.

Kabul kriterleri:
- Login akışı çalışıyor.
- Korumalı sayfa oturum kontrolü yapıyor.
- Logout çalışıyor.
- Typecheck ve lint başarılı.
```

### Demo Kontrolü

- Agent yeni auth kütüphanesi ekledi mi?
- Redirect server veya client tarafında tutarlı mı?
- Hata mesajı mevcut mu?
- Session gerçekte kontrol ediliyor mu?

---

# Bölüm 3 — Görev Yönetimi

## Prompt 6 — Görevleri Listele

```text
Amaç:
Oturum açmış kullanıcının yalnızca kendi görevlerini görebildiği görev listesini oluşturmak.

Mevcut bağlam:
- Supabase bağlantısı ve authentication akışı hazır.
- `tasks` tablosu hazır.
- Kullanıcı kimliği mevcut session üzerinden alınmalı.
- RLS politikaları veritabanında etkin olmalı.

Beklenen davranış:
- Görevler yalnızca oturum açmış kullanıcı için sorgulanmalı.
- Görevler oluşturulma tarihine göre en yeniden eskiye sıralanmalı.
- Boş liste durumu gösterilmeli.
- Veri yüklenirken loading durumu gösterilmeli.
- Sorgu hatası kullanıcıya güvenli bir mesajla gösterilmeli.

Kısıtlar:
- Yeni paket ekleme.
- Client tarafına service role key gönderme.
- Kullanıcı ID'sini sabit yazma.
- RLS yerine yalnızca frontend filtrelemesine güvenme.
- İlgisiz sayfaları değiştirme.

Çalışma biçimi:
1. Önce kullanacağın veri akışını ve değişecek dosyaları açıkla.
2. Yalnızca görev listeleme özelliğini uygula.
3. Diff özetini paylaş.
4. Typecheck ve lint çalıştır.

Kabul kriterleri:
- Kullanıcı yalnızca kendi görevlerini görür.
- Boş, loading ve hata durumları vardır.
- Typecheck ve lint başarılıdır.
```

---

## Prompt 7 — Yeni Görev Oluştur

```text
Amaç:
Oturum açmış kullanıcının yeni görev oluşturmasını sağlamak.

Beklenen davranış:
- Kullanıcı görev başlığı girebilmeli.
- Boş başlık kabul edilmemeli.
- Görev kaydı oturum açmış kullanıcıyla ilişkilendirilmeli.
- Kayıt başarılı olduğunda form temizlenmeli.
- Yeni görev listede görünmeli.
- Kayıt sırasında buton tekrar tekrar gönderime izin vermemeli.
- Hata kullanıcıya anlaşılır biçimde gösterilmeli.

Kısıtlar:
- Kullanıcı ID'sini formdan veya client tarafından güvenilir kabul etme.
- Yeni paket ekleme.
- Mevcut görev listeleme akışını bozma.
- Bu aşamada AI özelliği ekleme.
- İlgisiz refactor yapma.

Çalışma biçimi:
1. Önce server/client sorumluluklarını açıkla.
2. Değişecek dosyaları listele.
3. Yalnızca görev oluşturma özelliğini uygula.
4. Typecheck ve lint çalıştır.
5. Manuel test senaryolarını paylaş.

Kabul kriterleri:
- Geçerli görev oluşturulabiliyor.
- Boş görev engelleniyor.
- Görev doğru kullanıcıya bağlanıyor.
- Loading ve hata durumları mevcut.
```

---

## Prompt 8 — Görevi Tamamlandı Olarak İşaretle

```text
Amaç:
Kullanıcının kendi görevlerinden birini tamamlandı veya tamamlanmadı olarak işaretlemesini sağlamak.

Beklenen davranış:
- Görev durumu tek bir kullanıcı etkileşimiyle değişmeli.
- Yalnızca oturum açmış kullanıcının kendi görevi güncellenebilmeli.
- Başarılı güncelleme arayüzde görünmeli.
- Hata durumunda kullanıcı bilgilendirilmeli.
- Başarısız güncelleme yanlış bir tamamlandı görünümü bırakmamalı.

Kısıtlar:
- Yeni paket ekleme.
- Başka kullanıcı görevlerini güncelleyebilecek bir sorgu yazma.
- Tüm görev listesini gereksiz yere yeniden kurma.
- İlgisiz refactor yapma.

Çalışma biçimi:
1. Önce veri güncelleme ve UI senkronizasyon yaklaşımını açıkla.
2. Yalnızca bu özelliği uygula.
3. Diff özetini paylaş.
4. Typecheck ve lint çalıştır.

Kabul kriterleri:
- Durum güncellemesi doğru kayda uygulanır.
- Başka kullanıcının görevi güncellenemez.
- UI ve veritabanı durumu tutarlıdır.
```

---

## Prompt 9 — Kullanıcı Veri İzolasyonunu Kontrol Et

```text
Kod değiştirmeden mevcut görev sorgularını ve Supabase kullanımını güvenlik açısından incele.

Şunları kontrol et:

1. Kullanıcı kimliği güvenilir session kaynağından mı alınıyor?
2. SELECT, INSERT ve UPDATE işlemleri kullanıcıyla sınırlandırılmış mı?
3. RLS politikalarına güveniliyor mu?
4. Frontend filtresi yanlış biçimde güvenlik kontrolü olarak kullanılıyor mu?
5. Service role key herhangi bir client bundle'a girebilir mi?
6. Bir kullanıcı URL, request veya form verisini değiştirerek başka kullanıcının görevine erişebilir mi?
7. Hata mesajları hassas bilgi sızdırıyor mu?

Çıktıyı şu formatta ver:

- Kritik riskler
- Orta seviye riskler
- Düşük seviye riskler
- Doğrulanması gereken Supabase politikaları
- Önerilen düzeltmeler

Henüz kod değiştirme.
```

---

# Bölüm 4 — AI ile Görev Detaylandırma

## Prompt 10 — AI Özelliğini Planla

```text
Henüz kod değiştirme.

Hedef:
Kullanıcının kısa bir görev girdisini yapılandırılmış görev önerisine dönüştürmek.

Örnek kullanıcı girdisi:
"Cursor eğitimi için hazırlık yap."

Beklenen çıktı alanları:

- title: string
- description: string
- subtasks: string[]
- priority: "low" | "medium" | "high"

Şunları içeren bir uygulama planı hazırla:

1. Model çağrısının server-side konumu
2. Request doğrulaması
3. Modelden yapılandırılmış çıktı alma yöntemi
4. Model çıktısını runtime'da doğrulama
5. Hata ve timeout davranışı
6. Mock response'a geçiş yöntemi
7. UI loading ve error durumları
8. Kullanıcının öneriyi düzenleyebilmesi
9. API anahtarının korunması
10. Test senaryoları

Kısıtlar:
- API anahtarını client-side koda gönderme.
- Model çıktısını doğrulamadan veritabanına yazma.
- Bu aşamada otomatik kayıt yapma.
- Gereksiz paket önerme.
- Henüz kod değiştirme.

Planın sonunda canlı demoda uygulanacak minimum kapsamı belirt.
```

---

## Prompt 11 — AI Server Endpoint'ini Uygula

```text
Amaç:
Kısa görev girdisini yapılandırılmış görev önerisine dönüştüren server-side endpoint oluşturmak.

Beklenen input:

```json
{
  "task": "Cursor eğitimi için hazırlık yap."
}
```

Beklenen output:

```json
{
  "title": "Cursor eğitimi için demo ortamını hazırla",
  "description": "Eğitim sırasında kullanılacak proje ve servisleri kontrol et.",
  "subtasks": [
    "Başlangıç projesini test et",
    "Supabase bağlantısını kontrol et",
    "Vercel deployment'ını doğrula"
  ],
  "priority": "high"
}
```

Gereksinimler:
- Model çağrısı yalnızca server tarafında yapılmalı.
- `LLM_API_KEY` client bundle'a girmemeli.
- Boş veya aşırı uzun kullanıcı girdisi reddedilmeli.
- Model çıktısı beklenen şemaya göre doğrulanmalı.
- Geçersiz model çıktısı güvenli bir hata döndürmeli.
- Hata logları API anahtarını veya tam kullanıcı girdisini sızdırmamalı.
- Mock response yöntemi desteklenmeli.
- Yeni paket gerekiyorsa uygulamadan önce neden gerekli olduğunu belirt.

Çalışma biçimi:
1. Önce endpoint yolu, dosyalar ve yaklaşımı açıkla.
2. Yalnızca server endpoint'ini uygula.
3. UI değişikliği yapma.
4. Typecheck ve lint çalıştır.
5. Başarılı ve başarısız request örnekleri paylaş.

Kabul kriterleri:
- Endpoint geçerli yapılandırılmış JSON döndürüyor.
- Secret client'a gitmiyor.
- Hatalı input ve model çıktısı yönetiliyor.
- Typecheck ve lint başarılı.
```

---

## Prompt 12 — AI Özelliğini Arayüze Bağla

```text
Amaç:
Mevcut AI görev endpoint'ini görev oluşturma arayüzüne bağlamak.

Beklenen davranış:
- Kullanıcı kısa görev açıklaması girebilmeli.
- "AI ile detaylandır" işlemi başlatılabilmeli.
- İşlem sırasında loading durumu gösterilmeli.
- Sonuç title, description, subtasks ve priority alanlarına yerleştirilmeli.
- Kullanıcı AI önerisini kaydetmeden önce düzenleyebilmeli.
- AI çağrısı başarısız olursa normal görev oluşturma akışı kullanılabilmeli.
- AI çıktısı kullanıcı onayı olmadan otomatik kaydedilmemeli.

Kısıtlar:
- API anahtarını client tarafında kullanma.
- Mevcut görev oluşturma özelliğini bozma.
- Gereksiz state yönetimi kütüphanesi ekleme.
- İlgisiz UI refactor yapma.

Çalışma biçimi:
1. Önce UI veri akışını açıkla.
2. Değişecek bileşenleri listele.
3. Yalnızca AI arayüz entegrasyonunu uygula.
4. Typecheck ve lint çalıştır.
5. Manuel test senaryolarını paylaş.

Kabul kriterleri:
- AI önerisi arayüzde görünür.
- Kullanıcı öneriyi düzenleyebilir.
- Hata durumunda temel görev oluşturma çalışmaya devam eder.
```

---

# Bölüm 5 — Kod İnceleme ve Doğrulama

## Prompt 13 — Değişiklikleri İncele

### Slaytta Gösterilecek Kısa Sürüm

```text
Yaptığın değişiklikleri henüz değiştirmeden incele. Değişen dosyaları, kapsam dışı değişiklikleri, güvenlik risklerini ve eksik testleri raporla.
```

### Canlı Demoda Kullanılacak Tam Sürüm

```text
Henüz yeni değişiklik yapma.

Mevcut working tree ve son uygulanan görev için kod incelemesi yap.

Şunları raporla:

1. Değişen dosyalar ve her dosyadaki değişikliğin amacı
2. Görev kapsamı dışında yapılan değişiklikler
3. Eklenen veya değiştirilen bağımlılıklar
4. TypeScript ve runtime hata riskleri
5. Authentication ve authorization riskleri
6. Supabase RLS ve kullanıcı veri izolasyonu riskleri
7. API anahtarı veya secret sızıntısı riski
8. Model çıktısının doğrulanması
9. Eksik loading, empty ve error durumları
10. Eksik otomatik ve manuel testler

Her bulguyu şu önem seviyelerinden biriyle etiketle:

- Kritik
- Yüksek
- Orta
- Düşük

En sonda:

- Kabul edilebilir değişiklikler
- Düzeltilmesi gereken değişiklikler
- Geri alınması gereken değişiklikler

başlıklarını kullan.

Kod değiştirme.
```

---

## Prompt 14 — Diff'i Görev Kapsamıyla Karşılaştır

```text
Mevcut git diff'i verilen görevle karşılaştır.

Görev:
[BU ALANA UYGULANAN GÖREVİ YAPIŞTIR]

Şunları belirle:

- Görevi karşılayan değişiklikler
- Görev kapsamında olmayan değişiklikler
- Eksik kalan kabul kriterleri
- Gereksiz refactor veya dosya değişiklikleri
- Riskli silme veya yeniden adlandırmalar
- Yeni bağımlılıklar
- Test edilmemiş davranışlar

Kod değiştirme. Önce yalnızca inceleme raporu üret.
```

---

## Prompt 15 — Kalite Kontrollerini Çalıştır

```text
Mevcut değişiklikleri henüz değiştirme.

Aşağıdaki komutları sırayla çalıştır:

1. `npm run typecheck`
2. `npm run lint`
3. `npm run build`

Her komut için:

- Exit durumunu
- Kritik çıktıyı
- Başarısızsa kök neden tahminini
- Hatanın hangi dosyayla ilişkili olduğunu

raporla.

Bir komut başarısız olursa hatayı otomatik olarak düzeltme. Önce tüm sonuçları özetle ve düzeltme planı paylaş.
```

---

# Bölüm 6 — Debug ve Kurtarma

## Prompt 16 — Hatanın Kök Nedenini Bul

```text
Aşağıdaki hatayı henüz düzeltme:

[HATA MESAJINI VEYA LOGU BURAYA YAPIŞTIR]

Önce kök neden analizi yap.

Şu sırayı kullan:

1. Hata nerede oluşuyor?
2. En olası üç hipotez nedir?
3. Her hipotezi doğrulamak için hangi kanıt gerekir?
4. Hangi dosya veya konfigürasyon incelenmeli?
5. En düşük riskli doğrulama adımı nedir?
6. Sorun environment, kod, veritabanı veya deployment kaynaklı mı?

Çıktıyı şu formatta ver:

- Gözlenen belirti
- En olası kök neden
- Alternatif nedenler
- Doğrulama adımları
- Önerilen minimum düzeltme

Henüz kod değiştirme.
```

---

## Prompt 17 — Minimum Düzeltmeyi Uygula

```text
Onaylanan kök neden analizine göre yalnızca minimum düzeltmeyi uygula.

Kısıtlar:
- İlgisiz refactor yapma.
- Yeni paket ekleme.
- Başka dosyalarda biçimsel değişiklik yapma.
- Hatanın nedenini gizleyecek fallback ekleme.
- Mevcut çalışan davranışları değiştirme.

Uygulamadan sonra:

1. Değişen dosyaları özetle.
2. Düzeltmenin kök nedenle ilişkisini açıkla.
3. İlgili doğrulama komutunu çalıştır.
4. Aynı hatanın tekrar oluşup oluşmadığını kontrol et.
5. Yeni riskleri belirt.
```

---

## Prompt 18 — Değişikliği Geri Alma Planı

```text
Mevcut değişiklikleri henüz geri alma.

Git durumunu ve diff'i inceleyerek güvenli geri alma seçeneklerini açıkla.

Şunları ayır:

- Henüz commit edilmemiş değişiklikler
- Commit edilmiş fakat push edilmemiş değişiklikler
- Push edilmiş branch değişiklikleri
- Korunması gereken kullanıcı veya eğitmen değişiklikleri

Her durum için kullanılabilecek Git komutunu ve veri kaybı riskini belirt.

Destructive bir komutu doğrudan çalıştırma. Önce onay iste.
```

---

# Bölüm 7 — Git ve Deployment

## Prompt 19 — Commit Özeti Hazırla

```text
Mevcut git diff'i incele.

Henüz commit oluşturma veya push yapma.

Şunları üret:

1. Değişikliklerin kısa teknik özeti
2. Kullanıcıya etkisi
3. Çalıştırılan kalite kontrolleri
4. Bilinen sınırlamalar
5. Conventional Commits formatında tek bir commit mesajı
6. Gerekirse commit öncesi yapılması gereken son kontroller

Commit mesajı yapılan değişikliği doğru temsil etmeli; kapsamı olduğundan büyük göstermemeli.
```

---

## Prompt 20 — Vercel Build Hatasını Analiz Et

```text
Aşağıdaki Vercel build logunu henüz kod değiştirmeden analiz et:

[VERCEL BUILD LOGUNU BURAYA YAPIŞTIR]

Şunları belirle:

1. İlk gerçek hata satırı
2. Sonraki hatalardan hangileri zincirleme sonuç
3. Sorunun kod, bağımlılık, environment variable veya Vercel ayarı kaynaklı olup olmadığı
4. Yerelde aynı sorunu üretmek için çalıştırılacak komut
5. Minimum düzeltme
6. Düzeltmeden sonra çalıştırılacak doğrulamalar

Çıktıyı şu formatta ver:

- Kök neden
- Kanıt
- Minimum düzeltme
- Yerel doğrulama
- Vercel doğrulaması

Henüz kod değiştirme.
```

---

# Bölüm 8 — Acil Durum Kısa Promptları

## Agent Görevin Dışına Çıktığında

```text
Dur. Yeni değişiklik yapma.

Mevcut diff'i verilen görevle karşılaştır ve görev kapsamı dışındaki tüm değişiklikleri listele. Henüz hiçbir şeyi geri alma.
```

## Agent Çok Büyük Bir Plan Ürettiğinde

```text
Bu plan canlı demo için fazla geniş.

Planı, her biri en fazla birkaç dosyayı değiştiren ve bağımsız doğrulanabilen küçük görevlere böl. Yalnızca ilk görevi ayrıntılandır. Henüz kod yazma.
```

## Agent Gereksiz Paket Eklemek İstediğinde

```text
Yeni paket eklemeden önce şu üç noktayı açıkla:

1. Mevcut araçlarla neden çözülemiyor?
2. Paketin ek maliyeti ve riski nedir?
3. Paket eklemeden uygulanabilecek en basit alternatif nedir?

Henüz paketi kurma.
```

## Agent “Tamamlandı” Dediğinde

```text
Görevin tamamlandığını varsayma.

Kabul kriterlerini tek tek kontrol et, her kriter için kanıt göster ve çalıştırılmamış doğrulamaları listele. Henüz yeni değişiklik yapma.
```

## Süre Azaldığında

```text
Kalan süre sınırlı.

Mevcut görevi minimum çalışan kapsama indir. Zorunlu, ertelenebilir ve kapsam dışı maddeleri ayır. Yalnızca zorunlu maddeler için plan oluştur.
```

---

# Eğitim Sırasında Kullanılacak Görev Şablonu

```text
Amaç:

Mevcut bağlam:

Beklenen davranış:

Teknik kısıtlar:

Kapsam dışı:

Kabul kriterleri:

Çalıştırılacak kontroller:

Çalışma biçimi:
- Önce incele / planla / uygula
- Değişecek dosyaları önceden belirt
- İlgisiz değişiklik yapma
- Uygulama sonrasında diff ve test özeti paylaş
```

---

# Eğitim Öncesi Prompt Test Kontrol Listesi

- [ ] Repository analiz promptu doğru dosyaları görüyor.
- [ ] Plan promptu gereksiz teknoloji önermiyor.
- [ ] Authentication promptu hazır altyapıyı kullanıyor.
- [ ] Görev listeleme yalnızca oturum kullanıcısının verisini getiriyor.
- [ ] Görev oluşturma doğru `user_id` ile kayıt yapıyor.
- [ ] Görev güncelleme başka kullanıcının verisini değiştiremiyor.
- [ ] AI endpoint secret değerleri client tarafına göndermiyor.
- [ ] AI çıktısı beklenen yapıda doğrulanıyor.
- [ ] Mock response yöntemi çalışıyor.
- [ ] Typecheck, lint ve build promptu doğru komutları kullanıyor.
- [ ] Commit promptu commit veya push işlemini kendiliğinden yapmıyor.
- [ ] Vercel hata analiz promptu logu doğru yorumluyor.

# Henüz Netleştirilecek Alanlar

- LLM sağlayıcısı:
- LLM modeli:
- AI endpoint yolu:
- Yapı doğrulama yöntemi:
- Mock response environment variable'ı:
- Supabase yardımcı dosyalarının yolları:
- Login route:
- Görevler route'u:
- Production branch:
- Preview branch:
