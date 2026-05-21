# Etkinlik Yönetimi Uygulaması — Frontend

Angular 21 ile geliştirilmiş modern ve responsive kullanıcı arayüzü. Kullanıcıların etkinlik oluşturup yönetebileceği, diğer kullanıcıların etkinliklere katılım sağlayabileceği bir web uygulamasıdır.

---

## Kullanılan Teknolojiler

| Teknoloji | Versiyon |
|-----------|----------|
| Angular | 21 |
| TypeScript | 5.x |
| Bootstrap | 5.x |
| Bootstrap Icons | 1.x |
| RxJS | 7.x |
| Zone.js | 0.15.x |

---

## Proje Yapısı

```
src/
├── app/
│   ├── core/
│   │   ├── guards/
│   │   │   └── auth-guard.ts              # Oturum koruması (CanActivate)
│   │   ├── interceptors/
│   │   │   └── credentials-interceptor.ts # withCredentials — Session cookie
│   │   └── services/
│   │       ├── auth.ts                    # Kullanıcı oturum servisi
│   │       └── event.ts                   # Etkinlik API servisi
│   ├── models/
│   │   ├── event.model.ts                 # Event, EventCreateDto, PagedResponse
│   │   └── user.model.ts                  # User, LoginDto, RegisterDto
│   ├── pages/
│   │   ├── login/                         # Giriş sayfası
│   │   ├── register/                      # Kayıt sayfası
│   │   ├── event-list/                    # Etkinlik listesi
│   │   ├── event-detail/                  # Etkinlik detayı
│   │   ├── event-create/                  # Etkinlik oluşturma
│   │   ├── event-edit/                    # Etkinlik düzenleme
│   │   └── my-events/                     # Etkinliklerim
│   ├── shared/
│   │   ├── navbar/                        # Navigasyon çubuğu
│   │   ├── event-card/                    # Etkinlik kartı komponenti
│   │   ├── time-format-pipe.ts            # 14:30:00 → 14:30
│   │   └── date-format-pipe.ts            # 2026-06-15 → 15 Haziran 2026
│   ├── app.config.ts                      # HttpClient, interceptor yapılandırması
│   ├── app.routes.ts                      # Routing tanımları
│   ├── app.ts                             # Ana bileşen
│   └── app.html                           # Navbar + Router outlet
├── main.ts                                # Bootstrap — Zone.js import
└── styles.scss                            # Global stiller ve CSS değişkenleri
```

---

## Kurulum ve Çalıştırma

### Gereksinimler

- Node.js 18 veya üzeri
- npm
- Angular CLI

### Angular CLI Kurulumu

```bash
npm install -g @angular/cli
```

### Adımlar

```bash
# 1. Projeyi klonla
git clone <repo-url>
cd etkinlik-frontend

# 2. Bağımlılıkları yükle
npm install

# 3. Bootstrap'i yükle (ilk kurulumda gerekli)
npm install bootstrap bootstrap-icons

# 4. Geliştirme sunucusunu başlat
ng serve
```

Uygulama `http://localhost:4200` adresinde çalışmaya başlar.

> **Önemli:** Frontend'i çalıştırmadan önce backend'in `http://localhost:8090` adresinde çalışıyor olması gerekir.

---

## Önemli Yapılandırmalar

### Backend URL

Backend adresi değiştiyse şu dosyaları güncelle:

**`src/app/core/services/auth.ts`**
```typescript
private apiUrl = 'http://localhost:8090';
```

**`src/app/core/services/event.ts`**
```typescript
private base = 'http://localhost:8090/api/events';
```

### angular.json — Bootstrap Stilleri

`angular.json` dosyasında `styles` dizisi şu şekilde olmalıdır:

```json
"styles": [
  "node_modules/bootstrap/dist/css/bootstrap.min.css",
  "node_modules/bootstrap-icons/font/bootstrap-icons.min.css",
  "src/styles.scss"
]
```

---

## Sayfalar ve Özellikler

### Kullanıcı İşlemleri

| Sayfa | URL | Açıklama |
|-------|-----|----------|
| Giriş Yap | `/login` | Email ve şifre ile giriş |
| Kayıt Ol | `/register` | Ad soyad, email ve şifre ile kayıt |

### Etkinlik İşlemleri

| Sayfa | URL | Açıklama |
|-------|-----|----------|
| Etkinlik Listesi | `/events` | Yayındaki etkinlikleri listele, ara |
| Etkinlik Detayı | `/events/:id` | Etkinlik bilgileri ve katıl butonu |
| Etkinlik Oluştur | `/events/create` | Yeni etkinlik formu |
| Etkinlik Düzenle | `/events/:id/edit` | Mevcut etkinliği güncelle |
| Etkinliklerim | `/my-events` | Oluşturulan etkinlikleri yönet |

### Etkinliklerim Sayfası Özellikleri

| Buton | Açıklama |
|-------|----------|
| 👁 Görüntüle | Etkinlik detay sayfasına git |
| ✏️ Düzenle | Etkinlik düzenleme formunu aç |
| ▶ Yayınla | Durumu PUBLISHED yap |
| ⏸ Durdur | Durumu PAUSED yap |
| 🗄 Arşivle | Durumu ARCHIVED yap |
| 👥 Katılımcılar | Katılımcı listesini modal'da göster |
| 🗑 Sil | Etkinliği kalıcı olarak sil |

---

## Routing ve Sayfa Koruması

`auth-guard.ts` ile oturum açılmamış kullanıcılar korumalı sayfalara erişemez, `/login` sayfasına yönlendirilir.

| Sayfa | Auth Gerekli |
|-------|-------------|
| `/login` | ❌ |
| `/register` | ❌ |
| `/events` | ❌ |
| `/events/:id` | ❌ |
| `/events/create` | ✅ |
| `/events/:id/edit` | ✅ |
| `/my-events` | ✅ |

---

## Kimlik Doğrulama

HTTP Session tabanlı kimlik doğrulama kullanılmaktadır.

- `credentials-interceptor.ts` tüm HTTP isteklerine otomatik olarak `withCredentials: true` ekler
- Bu sayede tarayıcı session cookie'sini backend'e gönderir
- Kullanıcı bilgisi `localStorage`'da saklanır — sayfa yenilendiğinde oturum kaybolmaz
- Çıkış yapıldığında hem session hem localStorage temizlenir

---

## Etkinlik Durumları

| Durum | Renk | Kimler Görebilir |
|-------|------|-----------------|
| `PUBLISHED` | 🟢 Yeşil | Tüm kullanıcılar |
| `PAUSED` | 🟡 Sarı | Sadece etkinlik sahibi |
| `ARCHIVED` | ⚫ Gri | Sadece etkinlik sahibi |

---

## Tasarım

- **Tema:** Koyu (dark) — CSS değişkenleri ile kolayca özelleştirilebilir
- **Renk sistemi:** `src/styles.scss` içindeki `:root` bloğundan tüm renkler tek yerden yönetilir
- **Responsive:** Bootstrap grid sistemi ile mobil uyumlu
- **Animasyonlar:** Kart giriş animasyonları, buton hover efektleri

### Renk Değişkenleri

```scss
:root {
  --bg-primary: #1a1a2e;       /* Ana arka plan */
  --bg-secondary: #16213e;     /* İkincil arka plan */
  --bg-card: #0f3460;          /* Kart arka planı */
  --accent: #e94560;           /* Vurgu rengi */
  --text-primary: #eaeaea;     /* Ana yazı rengi */
  --text-secondary: #a8b2d8;   /* İkincil yazı rengi */
}
```

---

## Özel Pipe'lar

| Pipe | Kullanım | Örnek |
|------|----------|-------|
| `timeFormat` | `{{ event.time \| timeFormat }}` | `14:30:00` → `14:30` |
| `dateFormat` | `{{ event.date \| dateFormat }}` | `2026-06-15` → `15 Haziran 2026` |

---

## Backend Bağlantısı

Bu frontend, Spring Boot backend projesi ile birlikte çalışmaktadır.

- Backend: `http://localhost:8090`
- Frontend: `http://localhost:4200`
- Swagger: `http://localhost:8090/swagger-ui/index.html`
