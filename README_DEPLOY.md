# StagePass Live

Mobile web app untuk booking tiket konser dengan seat map, panel admin, QR tiket unik sekali pakai, dan validasi check-in.

## Cara Coba Lokal

1. Buka `index.html` di browser.
2. Masuk tab `Event`, pilih show.
3. Masuk tab `Booking`, pilih panel tiket dan kursi.
4. Setelah booking, tiket muncul di tab `Tiket`.
5. Masuk tab `Scan`, validasi kode tiket manual atau pakai kamera jika browser mendukung.
6. Tab `Admin` memakai PIN demo: `123456`.

## Deploy ke Netlify

1. Login ke Netlify.
2. Pilih `Add new site`.
3. Upload folder ini sebagai static site.
4. Netlify akan membaca `netlify.toml`.

## Deploy ke Vercel

1. Login ke Vercel.
2. Import folder/repository ini.
3. Framework preset: `Other`.
4. Build command dikosongkan.
5. Output directory: `.`.

## Catatan Penting

Versi ini masih static demo. Data event, tiket, admin, dan check-in disimpan di `localStorage` browser. Untuk produksi sungguhan, perlu backend/database supaya:

- Kursi sold tersinkron antar device.
- QR tidak bisa dipalsukan.
- Admin benar-benar aman.
- Payment gateway bisa dipasang.
- Tiket bisa dikirim ke WhatsApp/email.

Rekomendasi stack produksi berikutnya: Next.js + Supabase/Firebase + Midtrans/Xendit + hosting Vercel.
