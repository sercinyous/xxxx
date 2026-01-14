# Vercel'e Deploy Rehberi

## Hızlı Başlangıç

### 1. GitHub'a Push Edin

```bash
git add .
git commit -m "Fix errors and prepare for Vercel deployment"
git push origin main
```

### 2. Vercel'de Proje Oluşturun

1. [vercel.com](https://vercel.com) adresine gidin ve giriş yapın
2. "Add New..." → "Project" butonuna tıklayın
3. GitHub reponuzu seçin
4. "Import" butonuna tıklayın

### 3. Yapılandırma

Vercel otomatik olarak Next.js projenizi algılayacaktır:
- **Framework Preset**: Next.js (otomatik)
- **Build Command**: `npm run build` (otomatik)
- **Output Directory**: `.next` (otomatik)
- **Install Command**: `npm install` (otomatik)

### 4. Environment Variables (Ortam Değişkenleri)

Vercel dashboard'unda:
1. Project Settings → Environment Variables sekmesine gidin
2. Yeni değişken ekleyin:
   - **Name**: `X_BEARER_TOKEN`
   - **Value**: X API Bearer Token'ınız
   - **Environment**: Production, Preview, Development (hepsini seçin)

### 5. Deploy

"Deploy" butonuna tıklayın. Vercel otomatik olarak:
- Bağımlılıkları yükleyecek
- Projeyi build edecek
- Production URL'i oluşturacak

## Notlar

- Her git push'ta otomatik olarak yeni deployment oluşturulur
- Preview deployments her pull request için otomatik oluşturulur
- Environment variables'ları güncellemek için yeni bir deployment gerekir

## Sorun Giderme

### Build Hatası
- `npm run build` komutunu lokal olarak çalıştırın
- Hataları kontrol edin ve düzeltin

### API Hatası
- Environment variables'ların doğru ayarlandığından emin olun
- X API token'ının geçerli olduğundan emin olun

### Image Hatası
- `next.config.js` dosyasında remote image domain'lerinin eklendiğinden emin olun
