# 1–63 Kartlı Sayı Tahmin Oyunu

Bu proje, **Next.js** ve **Tailwind CSS** kullanılarak geliştirilmiş interaktif bir **1 ile 63 arasındaki sayıları tahmin etme** oyunudur.

## Projenin Amacı

Oyuncunun aklından tuttuğu **1 ile 63** arasındaki bir sayıyı, ikilik (binary) sayı sisteminin mantığına dayanan **6 farklı kart** üzerinden yöneltilen sorularla adım adım bulmayı amaçlar. Kullanıcı her kartta tuttuğu sayının bulunup bulunmadığını işaretler ve kartların ağırlıkları (`1, 2, 4, 8, 16, 32`) toplanarak tutulan sayı hesaplanır.

## Özellikler

- **1–63 Aralığı Desteği:** 6 ikilik basamak kartıyla 1'den 63'e kadar tüm tam sayıları tahmin etme.
- **İlerleme Takibi:** Cevaplanan kartları gösteren ilerleme göstergesi.
- **Tekrar Oynama:** Oyunu sıfırlayıp yeni bir sayıyla yeniden başlama imkanı.
- **Modern Arayüz:** Next.js ve Tailwind CSS ile hazırlanmış sade ve duyarlı tasarım.

## Yerel Ortamda Çalıştırma

1. Bağımlılıkları yükleyin:
   ```bash
   npm install This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
