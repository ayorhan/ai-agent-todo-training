# AI Agentlarla Yazılım Geliştirme — Eğitmen Demo Runbook

## Eğitim Bilgileri

- Süre: 120 dakika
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
- Production deployment süreci açıklanır veya uygulanır.

## 120 Dakikalık Akış

| Süre | Bölüm | İçerik |
|---|---|---|
| 00–10 dk | Açılış | Eğitim amacı, beklentiler ve oluşturulacak uygulama |
| 10–30 dk | Temel kavramlar | Repository, frontend, backend, API, Git, deployment ve MCP |
| 30–45 dk | Agentic geliştirme | Coding agent, Cursor modları ve görev tanımlama |
| 45–55 dk | Demo 1 | Repository analizi ve uygulama planı |
| 55–80 dk | Demo 2 | Authentication ve temel görev işlemleri |
| 80–95 dk | Demo 3 | AI ile görev detaylandırma özelliği |
| 95–105 dk | Demo 4 | Diff inceleme, test ve hata kontrolü |
| 105–115 dk | Demo 5 | GitHub, build ve Vercel deployment |
| 115–120 dk | Kapanış | Öğrenilenler ve yazılımcının yeni rolü |

## Demo Öncesi Teknik Durum

Eğitim başlamadan önce:

- Cursor hesabı açık olmalı.
- Cursor kullanım kotası kontrol edilmiş olmalı.
- GitHub hesabı açık olmalı.
- Supabase projesi çalışıyor olmalı.
- Vercel projesi çalışıyor olmalı.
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
git switch starter
git pull origin starter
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

25 dakika

### Amaç

Onaylanan planın küçük ve kontrol edilebilir adımlarla uygulanmasını göstermek.

### Uygulama Sırası

1. Supabase bağlantısını kontrol et.
2. Kullanıcı oturumunu doğrula.
3. Görevleri oturum açmış kullanıcı için listele.
4. Yeni görev oluştur.
5. Görevi tamamlandı olarak işaretle.
6. Kullanıcının yalnızca kendi verisini görebildiğini kontrol et.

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

## Demo 5 — GitHub ve Vercel Deployment

### Süre

10 dakika

### Amaç

Yerel değişikliklerin production ortamına nasıl ulaştığını göstermek.

### İşlem Akışı

```bash
git status
git add .
git commit -m "feat: add AI-assisted task workflow"
git push -u origin live-demo
```

Ardından:

1. GitHub'da commit'i göster.
2. Vercel deployment sürecini aç.
3. Build loglarını göster.
4. Preview deployment'ı aç.
5. Temel kullanıcı senaryosunu kontrol et.

### Production Kontrolleri

- Sayfa açılıyor mu?
- Kullanıcı giriş yapabiliyor mu?
- Görev eklenebiliyor mu?
- Kullanıcı yalnızca kendi görevlerini görüyor mu?
- AI özelliği çalışıyor mu?
- Environment variable'lar tanımlı mı?
- Tarayıcı konsolunda hata var mı?

### Kurtarma Planı

Canlı deployment başarısız olursa:

1. Build logunu Cursor'a analiz ettir.
2. Önceden çalışan production uygulamasını göster.
3. Final branch'in son deployment'ını aç.
4. Hazır ekran kaydını kullan.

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
- Son 5 dakikayı mutlaka kapanış için ayır.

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

## Henüz Tamamlanmamış Alanlar

Aşağıdaki alanlar ilgili hazırlık adımlarında güncellenecek:

- Kullanılacak LLM sağlayıcısı:
- Kullanılacak model:
- Supabase proje bilgileri:
- Production URL:
- Preview deployment URL:
- Test kullanıcıları:
- Mock response yöntemi:
- Checkpoint commit bilgileri:
- Yedek video konumları:
