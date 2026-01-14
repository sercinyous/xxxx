# X Analytics Panel 📊

Profesyonel X (Twitter) analiz paneli. Tweet performansını, takipçi büyümesini ve rakiplerinizi analiz edin.

![X Analytics Panel](https://via.placeholder.com/800x400?text=X+Analytics+Panel)

## ✨ Özellikler

- 📈 **Gerçek Zamanlı Analitik**: Tweet görüntülenmeleri, beğeniler, retweet'ler ve daha fazlası
- 👥 **Takipçi Takibi**: Takipçi büyümesi ve değişim grafikleri
- 🎯 **Rakip Analizi**: Rakiplerinizi karşılaştırın, radar grafikleri ile görselleştirin
- 📱 **Responsive Tasarım**: Mobil ve masaüstü uyumlu
- 🌙 **Karanlık Mod**: X temalı karanlık arayüz
- 📊 **Etkileşimli Grafikler**: Alan ve çubuk grafik seçenekleri

## 🚀 Kurulum

### 1. Projeyi klonlayın

```bash
git clone <repo-url>
cd x-analytics-panel
```

### 2. Bağımlılıkları yükleyin

```bash
npm install
# veya
yarn install
# veya
pnpm install
```

### 3. Ortam değişkenlerini ayarlayın

```bash
cp .env.example .env.local
```

`.env.local` dosyasını düzenleyin ve X API Bearer Token'ınızı ekleyin:

```env
X_BEARER_TOKEN=your_bearer_token_here
```

### 4. Geliştirme sunucusunu başlatın

```bash
npm run dev
# veya
yarn dev
# veya
pnpm dev
```

Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açın.

## 🌐 Vercel'e Deploy

### 1. GitHub'a push edin

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. Vercel'de yeni proje oluşturun

1. [vercel.com](https://vercel.com) adresine gidin
2. "New Project" butonuna tıklayın
3. GitHub reponuzu seçin
4. "Import" butonuna tıklayın

### 3. Ortam değişkenlerini ekleyin

Vercel dashboard'unda:

1. Project Settings → Environment Variables
2. `X_BEARER_TOKEN` adında değişken ekleyin
3. Bearer token değerinizi yapıştırın

### 4. Deploy edin

Vercel otomatik olarak deploy edecektir. Her push'ta yeni deployment oluşturulur.

## 🔑 X API Token Alma

1. [Twitter Developer Portal](https://developer.twitter.com/en/portal/dashboard) adresine gidin
2. Yeni bir proje/uygulama oluşturun
3. "Keys and tokens" sekmesinden Bearer Token alın
4. API v2 erişiminin aktif olduğundan emin olun

### Gerekli API Erişimleri

- `tweet.read` - Tweet okuma
- `users.read` - Kullanıcı bilgileri
- `follows.read` - Takipçi bilgileri

## 📁 Proje Yapısı

```
x-analytics-panel/
├── app/
│   ├── api/
│   │   ├── analytics/
│   │   │   └── route.ts      # Analytics API endpoint
│   │   └── competitors/
│   │       └── route.ts      # Competitor API endpoint
│   ├── globals.css           # Global stiller
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Ana sayfa
├── components/
│   ├── AnalyticsChart.tsx    # Grafik bileşeni
│   ├── CompetitorAnalysis.tsx# Rakip analizi
│   ├── Header.tsx            # Üst menü
│   ├── ProfileCard.tsx       # Profil kartı
│   ├── StatCard.tsx          # İstatistik kartı
│   └── TweetList.tsx         # Tweet listesi
├── lib/
│   ├── mock-data.ts          # Demo verileri
│   ├── utils.ts              # Yardımcı fonksiyonlar
│   └── x-api.ts              # X API istemcisi
├── types/
│   └── index.ts              # TypeScript tipleri
└── ...config files
```

## 🎨 Özelleştirme

### Renkler

`tailwind.config.ts` dosyasında X renk paletini özelleştirebilirsiniz:

```typescript
colors: {
  'x-black': '#000000',
  'x-blue': '#1d9bf0',
  'x-green': '#00ba7c',
  // ...
}
```

### Tema

`app/globals.css` dosyasında CSS değişkenlerini düzenleyebilirsiniz.

## 🔧 API Kullanımı

### Analytics Endpoint

```typescript
GET /api/analytics?username=<username>

// Response
{
  user: UserMetrics,
  tweets: TweetMetrics[],
  historical: HistoricalData[],
  growth: {
    followers_change: number,
    followers_percent: number,
    impressions_change: number,
    engagement_rate: number
  }
}
```

### Competitors Endpoint

```typescript
POST /api/competitors
Body: { usernames: string[] }

// Response
CompetitorData[]
```

## 📝 Demo Modu

API token olmadan da çalışır! Mock data ile demo modunda kullanabilirsiniz. Bu, geliştirme sırasında veya API limitlerini aşmadan test etmek için idealdir.

## 🤝 Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit edin (`git commit -m 'Add amazing feature'`)
4. Push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

## 📄 Lisans

MIT License - Detaylar için [LICENSE](LICENSE) dosyasına bakın.

## 🙏 Teşekkürler

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Recharts](https://recharts.org/)
- [Lucide Icons](https://lucide.dev/)
- [Twitter API v2](https://developer.twitter.com/en/docs/twitter-api)

---

**X Analytics Panel** ile sosyal medya performansınızı takip edin! 🚀
