# AI Agentlarla Yazılım Geliştirme — Eğitmen Demo Runbook

## Eğitim Bilgileri

- Süre: 120 dakika (55 dakika eğitim + 10 dakika ara + 55 dakika eğitim)
- Format: Online eğitim ve canlı demo
- Hedef kitle: Bilgisayar mühendisliği öğrencileri
- Ana araç: Cursor
- Demo uygulaması: AI destekli görev yönetimi uygulaması
- Demo yaklaşımı: Eğitmen kontrollü canlı geliştirme

## Eğitimin Temel Mesajı

AI coding agent kod üretimini hızlandırabilir; problemi tanımlama, planı değerlendirme, değişiklikleri inceleme ve sonucu doğrulama sorumluluğu geliştiricide kalır.

## Eğitim Sonunda Gösterilecek Çıktı

Katılımcılar eğitim sonunda aşağıdaki akışı görmüş olmalı:

1. Mevcut repository'nin agent tarafından incelenmesi
2. Uygulama planı hazırlanması
3. Planın insan tarafından değerlendirilmesi
4. Küçük bir full-stack özelliğin geliştirilmesi
5. Supabase ile kullanıcı ve veri bağlantısı
6. Gerçek bir LLM özelliğinin eklenmesi
7. Kod değişikliklerinin ve diff'in incelenmesi
8. Typecheck, lint ve build kontrolleri
9. GitHub ve Vercel üzerinden deployment

## Başarı Kriterleri

Eğitim başarılı kabul edilirken uygulamanın bütün özelliklerinin sıfırdan yazılması gerekmez.

Başarı kriterleri:

- Agent repository yapısını doğru analiz eder.
- Agent uygulama öncesinde anlaşılır bir plan üretir.
- En az bir özellik canlı olarak geliştirilir.
- Birden fazla dosyada yapılan değişiklikler incelenir.
- En az bir hata veya eksik davranış düzeltilir.
- Typecheck, lint ve build sonuçları gösterilir.
- Çalışan final uygulama gösterilir.
- GitHub push sonrası otomatik Vercel deployment süreci gösterilir.

## 120 Dakikalık Akış

| Süre | Bölüm | İçerik |
|---|---|---|
| 00–10 dk | Açılış | Eğitim amacı, beklentiler ve oluşturulacak uygulama |
| 10–30 dk | Temel kavramlar | Repository, frontend, backend, API, Git, deployment ve MCP |
| 30–45 dk | Agentic geliştirme | Coding agent, Cursor modları ve görev tanımlama |
| 45–55 dk | Demo 1 | Repository analizi ve uygulama planı |
| 55–65 dk | Ara | 10 dakika |
| 65–85 dk | Demo 2 | Hazır Supabase bağlantısı üzerinden authentication ve görev işlemleri |
| 85–100 dk | Demo 3 | AI ile görev detaylandırma özelliği |
| 100–110 dk | Demo 4 | Diff inceleme, test ve hata kontrolü |
| 110–117 dk | Demo 5 | GitHub push ve otomatik Vercel deployment |
| 117–120 dk | Kapanış | Öğrenilenler ve yazılımcının yeni rolü |

## Demo Öncesi Teknik Durum

Eğitim başlamadan önce:

- Cursor hesabı açık olmalı.
- Cursor kullanım kotası kontrol edilmiş olmalı.
- GitHub hesabı açık olmalı.
- Supabase projesi çalışıyor olmalı.
- Vercel projesi GitHub repository'ye bağlı olmalı.
- LLM API anahtarı aktif olmalı.
- Final uygulama production ortamında çalışıyor olmalı.
- İki test kullanıcısı hazır olmalı.
- Checkpoint branch'leri GitHub'da bulunmalı.
- Repository'nin temiz bir yerel kopyası bulunmalı.
- Kısa yedek ekran kayıtları erişilebilir olmalı.

## Canlı Demo Branch'i

`main` veya `starter` branch'i üzerinde doğrudan değişiklik yapılmaz.

Eğitimden hemen önce:

```bash
git fetch --all
git switch demo-starter
git pull origin demo-starter
git switch -c live-demo
```

Kontrol:

```bash
git branch
git status
```

Beklenen durum:

```text
* live-demo
  main
  starter
```

## Demo 1 — Repository'yi Anlama ve Planlama

### Süre

10 dakika

### Amaç

Agent'ın kod değiştirmeden önce mevcut projeyi incelemesini ve uygulama planı hazırlamasını göstermek.

### Cursor Çalışma Biçimi

1. Ask ile repository analizi
2. Plan ile uygulama planı
3. Planın eğitmen tarafından değerlendirilmesi
4. Henüz kod değişikliği yapılmaması

### Gösterilecek Noktalar

- Proje klasör yapısı
- Kullanılan framework
- Mevcut sayfalar ve bileşenler
- Eksik özellikler
- Gerekli servis bağlantıları
- Değişmesi beklenen dosyalar
- Olası riskler

### Beklenen Sonuç

Agent aşağıdaki alanları içeren bir plan üretmeli:

- Authentication
- Kullanıcı oturumu
- Görev tablosu
- Görev listeleme
- Görev oluşturma
- Yetkilendirme
- AI endpoint
- Test ve deployment

### Kontrol Soruları

- Agent projeyi doğru anladı mı?
- Mevcut olmayan bir yapı varsaydı mı?
- Gereksiz kütüphane önerdi mi?
- Plan doğru sırada mı?
- Güvenlik ve test adımları var mı?

### Kurtarma Planı

Agent yanlış analiz üretirse:

1. Yanlış varsayımı açıkça belirt.
2. İlgili dosyayı context'e ekle.
3. Analizi yeniden yaptır.
4. Süre uzarsa hazır planı göster.

## Demo 2 — Authentication ve Görev İşlemleri

### Süre

20 dakika

### Amaç

Önceden hazırlanmış Supabase ve authentication altyapısının agent tarafından incelenmesini, eksik bağlantıların tamamlanmasını ve temel görev işlemlerinin küçük adımlarla geliştirilmesini göstermek.

### Önceden Hazırlanacak Altyapı

Eğitimden önce aşağıdakiler hazır olmalı:

- Supabase projesi oluşturulmuş olmalı.
- Authentication etkinleştirilmiş olmalı.
- Environment variable'lar hazırlanmış olmalı.
- Supabase client yardımcı dosyaları bulunmalı.
- Login arayüzü veya temel authentication dosyaları hazır olmalı.
- İki test kullanıcısı oluşturulmuş olmalı.
- `tasks` tablosu ve RLS politikaları hazırlanmış olmalı.

Canlı eğitim sırasında sıfırdan Supabase veya authentication kurulumu yapılmayacak. Agent mevcut bağlantıyı inceleyecek, eksik uygulama katmanını tamamlayacak ve sonucu doğrulayacak.

### Uygulama Sırası

1. Hazır Supabase bağlantısını incele.
2. Environment variable'ların kullanımını kontrol et.
3. Önceden hazırlanmış authentication kodunu uygulamaya bağla.
4. Kullanıcı oturumunu doğrula.
5. Görevleri oturum açmış kullanıcı için listele.
6. Yeni görev oluştur.
7. Görevi tamamlandı olarak işaretle.
8. Kullanıcının yalnızca kendi verisini görebildiğini kontrol et.

### Çalışma Kuralı

Agent'a bütün özellikler tek seferde verilmez.

Her adım için:

1. Görevi açıkla.
2. Değiştirilecek alanları sor.
3. Yalnızca ilgili adımı uygulat.
4. Diff'i incele.
5. Uygulamayı kontrol et.
6. Sonraki adıma geç.

### Kontrol Komutları

```bash
npm run typecheck
npm run lint
```

### Beklenen Sonuç

- Kullanıcı oturumu çalışır.
- Görevler kullanıcıyla ilişkilendirilir.
- Görev eklenebilir.
- Görev tamamlanabilir.
- Başka kullanıcının görevleri görüntülenemez.

### Kurtarma Planı

Sorun çözülmezse:

```bash
git status
git diff
git restore .
git switch checkpoint-auth
```

Görev özellikleri aşamasında sorun oluşursa:

```bash
git switch checkpoint-tasks
```

## Demo 3 — AI Özelliğini Ekleme

### Süre

15 dakika

### Amaç

Kısa bir kullanıcı girdisini yapılandırılmış göreve dönüştüren gerçek bir LLM özelliği eklemek.

### Kullanıcı Girdisi

```text
Cursor eğitimi için hazırlık yap.
```

### Beklenen Model Çıktısı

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

### Gösterilecek Noktalar

- Model çağrısının server tarafında yapılması
- API anahtarının frontend'e gönderilmemesi
- Yapılandırılmış çıktı
- Loading durumu
- Hata durumu
- Model çıktısının doğrulanması
- Kullanıcının AI çıktısını düzenleyebilmesi

### Kurtarma Planı

LLM servisi çalışmazsa:

1. API kotasını kontrol et.
2. Server loglarını aç.
3. Hazır mock response'u etkinleştir.
4. Gerekirse `checkpoint-ai` branch'ine geç.

## Demo 4 — Agent Kodunu Kontrol Etme

### Süre

10 dakika

### Amaç

Agent'ın görevi tamamladığını söylemesinin yeterli olmadığını göstermek.

### Kontrol Akışı

```bash
git status
git diff --stat
git diff
npm run typecheck
npm run lint
npm run build
```

### İncelenecek Konular

- Beklenmeyen dosya değişikliği
- Gereksiz bağımlılık
- TypeScript hatası
- Secret sızıntısı
- Client-side API anahtarı
- Eksik kullanıcı doğrulaması
- Eksik hata durumu
- Başka kullanıcı verisine erişim
- Model çıktısının doğrulanmaması

### Beklenen Sonuç

Katılımcılar çalışan kod ile güvenilir kod arasındaki farkı görmeli.

## Demo 5 — GitHub Push ve Otomatik Vercel Deployment

### Süre

7 dakika

### Amaç

Önceden kurulmuş GitHub–Vercel entegrasyonu üzerinden her push işleminin otomatik olarak yeni bir deployment oluşturduğunu göstermek.

### Eğitim Öncesi Hazırlık

- GitHub repository Vercel projesine bağlanmış olmalı.
- `main` branch'i production branch olarak tanımlanmış olmalı.
- Diğer branch'ler için preview deployment etkin olmalı.
- Gerekli environment variable'lar Vercel'de tanımlanmış olmalı.
- En az bir başarılı production deployment bulunmalı.
- Final uygulama URL'si önceden test edilmiş olmalı.

### Canlı İşlem Akışı

```bash
git status
git add .
git commit -m "feat: add AI-assisted task workflow"
git push -u origin live-demo
```

Ardından:

1. GitHub'da yeni commit'i göster.
2. Vercel dashboard'da başlayan deployment'ı göster.
3. GitHub commit'i ile deployment arasındaki bağlantıyı göster.
4. Build loglarının temel bölümlerini göster.
5. Preview deployment URL'sini aç.
6. Uygulamanın yeni sürümünü doğrula.

### Anlatılacak Noktalar

- Her push yeni bir deployment tetikleyebilir.
- `main` dışındaki branch'ler preview ortamı oluşturabilir.
- Production ve preview deployment aynı şey değildir.
- Build başarısız olduğunda eski çalışan deployment erişilebilir kalabilir.
- Deployment başarılı görünse bile uygulama manuel olarak kontrol edilmelidir.

### Production ve Preview Kontrolleri

- Sayfa açılıyor mu?
- Kullanıcı giriş yapabiliyor mu?
- Görev eklenebiliyor mu?
- Kullanıcı yalnızca kendi görevlerini görüyor mu?
- AI özelliği çalışıyor mu?
- Environment variable'lar doğru ortamda tanımlı mı?
- Tarayıcı konsolunda hata var mı?

### Kurtarma Planı

Canlı deployment başarısız olursa:

1. Vercel build logunu aç.
2. Hata mesajını Cursor'a analiz ettir.
3. Önceden çalışan production deployment'ı göster.
4. Final branch'in başarılı deployment'ını aç.
5. Gerekirse hazır ekran kaydını kullan.

## Eğitim Sırasında Kullanılacak Kontrol Noktaları

Her önemli agent işlemi sonrasında:

- Agent ne yapmayı planlıyor?
- Hangi dosyalar değişecek?
- Yeni paket ekleniyor mu?
- Yapılan değişiklik görev kapsamında mı?
- Sonuç nasıl doğrulanacak?
- Hata durumunda nasıl geri dönülecek?

## Süre Yönetimi Kuralları

- Bir hata üzerinde en fazla 3 dakika çalış.
- Sorun çözülmezse checkpoint branch'ine geç.
- Agent'ın uzun açıklamalarını tamamen okutma.
- Diff içinde yalnızca kritik bölümleri göster.
- Kodun her satırını açıklamaya çalışma.
- Deployment 5 dakikadan uzun sürerse çalışan production sürümüne geç.
- İlk 55 dakikanın sonunda ara ver.
- Aradan sonra canlı demo bölümüne hazır branch üzerinden devam et.
- Son 3 dakikayı mutlaka kapanış için ayır.

## Demo Sonrası Temizlik

Eğitim bittikten sonra:

```bash
git switch main
git branch -D live-demo
```

Remote demo branch'i artık gerekmiyorsa:

```bash
git push origin --delete live-demo
```

## Kararlaştırılan Eğitim Yaklaşımı

- Eğitim yapısı: 55 dakika eğitim + 10 dakika ara + 55 dakika eğitim
- Authentication yaklaşımı: Önceden hazırlanmış Supabase bağlantısının tamamlanması
- Deployment yaklaşımı: Önceden kurulmuş GitHub–Vercel entegrasyonu üzerinden canlı push ve otomatik preview deployment

## Henüz Tamamlanmamış Alanlar

Aşağıdaki alanlar ilgili hazırlık adımlarında güncellenecek:

- Kullanılacak LLM sağlayıcısı:
- Kullanılacak model:
- Supabase proje bilgileri:
- Production URL: https://ai-agent-todo-training.vercel.app
- Preview deployment URL: https://ai-agent-todo-training-git-live-demo-the-school-of-ai.vercel.app
- Test kullanıcıları:
- Mock response yöntemi:
- Checkpoint commit bilgileri:
- Yedek video konumları:
