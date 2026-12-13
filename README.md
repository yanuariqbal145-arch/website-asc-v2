# ASC Astronomy Space Community — V2

Website statis responsif, siap deploy ke Vercel.

## Fitur V2
- Animasi bintang dan tata surya.
- Layout anti-scroll horizontal / anti layar bergeser ke samping.
- Peta bintang mini ilustratif (canvas).
- ISS Tracker memakai endpoint publik WhereTheISS.
- Astronomy Quiz 20 soal dan skor.
- Space News memakai Spaceflight News API.
- Formulir pendaftaran dan kartu anggota PNG.
- Member Directory lokal, hapus data, dan ekspor CSV.
- Link grup WhatsApp ASC sudah dipasang.

## Deploy ke Vercel
1. Ekstrak ZIP.
2. Upload seluruh isi folder ke GitHub repository.
3. Di Vercel pilih Add New → Project lalu import repository.
4. Framework Preset: Other. Build command dan output directory kosongkan.
5. Tekan Deploy.

## Catatan penting
- Tidak menggunakan NASA APOD, Supabase, atau database server.
- Member Directory menggunakan localStorage: data hanya ada pada browser/perangkat yang mendaftar, tidak otomatis terkumpul sebagai daftar anggota bersama.
- ISS Tracker dan Space News memerlukan internet serta layanan API publik. Jika layanan tidak tersedia, website menampilkan pesan.
- Peta langit adalah ilustrasi edukasi, bukan peta astronomi presisi.
