# Axel Darren Suryanto · [axeldev.tech](https://axeldev.tech/)

Portofolio React dan Vite. Kamu bisa mengubah kontennya lewat [Pages CMS](https://app.pagescms.org/) tanpa membuka editor kode. Perubahan tersimpan sebagai commit di GitHub, jadi kamu bisa melihat riwayatnya dan memulihkan versi lama. Situs membaca konten saat proses build dan tetap bisa dibuka tanpa koneksi ke CMS.

## Hubungkan editor sekali

1. Masuk ke [Pages CMS](https://app.pagescms.org/) dengan GitHub. Pasang aplikasi GitHub Pages CMS untuk repositori **Axeldarren/TechPortfolio**.
2. Buka **TechPortfolio** dan pilih branch yang sudah memiliki [konfigurasi editor](.pages.yml). Setelah perubahan digabung ke `main`, kamu bisa menggunakan branch itu untuk pembaruan rutin.
3. Cek menu **Profil dan CV**, **Pengalaman**, dan **Proyek**. Untuk mengetes tanpa mengubah situs publik, pilih branch pratinjau terlebih dahulu.

## Perbarui portofolio

- **Pengalaman** — Tambahkan posisi, isi periode dan maksimal tiga poin pencapaian, lalu geser posisi terbaru ke paling atas. Untuk promosi, gunakan nama perusahaan yang sama. Matikan **Posisi saat ini** di jabatan lama dan ganti *Present* dengan bulan berakhir. Aktifkan opsi itu di jabatan baru.
- **Proyek** — Tambahkan proyek, beri alamat pendek yang unik, tulis ringkasan dan pilih gambar sampul. Misalnya, alamat pendek `itlist` membuka halaman `/projects/itlist`. Aktifkan **Tampilkan di beranda** untuk proyek pilihan. Geser proyek terpenting ke atas. Untuk proyek dengan NDA, centang **Sembunyikan gambar dan tautan** dan kosongkan tautan serta gambar di sampul dan setiap langkah. Semua berkas yang diunggah ke repositori ini bersifat publik.
- **Profil dan CV** — Perbarui nama, perkenalan, foto, domisili, atau kontak. Untuk mengganti CV, pilih kolom **CV (PDF)**, unggah PDF baru, lalu pilih berkas itu.

Di **Profil dan CV**, isi **Cerita di halaman About** untuk memperbarui `/about`. Urutkan gambar di **Foto wisuda** dan **Foto bersama teman kantor** untuk mengatur album. Foto wisuda pertama menjadi sampul. Bagian **Di luar pekerjaan** memasok kartu dan piano di beranda serta minat lainnya di halaman About.

Beranda merangkum tiga perusahaan teratas di bagian **Experience**. Isi **Sorotan pekerjaan → Catatan produk** di posisi saat ini untuk menampilkan hingga tiga cerita di bagian **See my work**.

Masukkan penghargaan di **Sorotan pekerjaan → Penghargaan**. Kelompokkan penghargaan dari acara yang sama dan jelaskan mana yang diraih tim atau pribadi. Penghargaan tampil terpisah dari tiga poin pencapaian, baik di sorotan beranda maupun di halaman **Experience**.

### Menulis studi kasus

1. Isi **Peran saya**, **Cakupan atau tim**, **Masalah dan alasan membuat proyek**, lalu **Kontribusi saya**. Ceritakan satu situasi pengguna dan keputusan yang kamu ambil.
2. Tambahkan langkah di **Perjalanan pengguna**. Unggah gambar dan tulis teks alternatif di setiap langkah untuk membuat galeri. Tanpa gambar, langkah ditampilkan sebagai daftar. Ilustrasi persetujuan di ponsel memakai tiga layar contoh saat ketiga langkah tidak memiliki gambar.
3. Jelaskan **Tantangan**, **Solusi dan pilihan teknologi**, lalu **Hasil yang bisa dibuktikan** jika tersedia. Tambahkan teknologi untuk filter proyek. Pertahankan alamat pendek setelah membagikan tautan.
4. Untuk mengganti ilustrasi dengan gambar sendiri, pilih **Gambar sampul proyek**, kosongkan pilihan ilustrasi, lalu perbarui keterangannya. Gambar yang diunggah menggantikan ilustrasi bawaan. Simpan tautan GitHub hanya untuk repositori publik. Menyembunyikan tombol tetap menyimpan alamatnya di berkas JSON publik.

**Nusantara World** dan **Lighthouse Story** memakai gambar hasil akhir proyek. **Transfinance Mobile Approval** memakai mockup dengan data contoh. Untuk proyek baru, gunakan gambar publik atau contoh fiktif dan jelaskan sumber visual di **Keterangan gambar**.

Kamera 3D memuat foto dari profil. Jika WebGL tidak tersedia, versi statis menggunakan dua gambar di `public/camera-front.png` dan `public/camera-back.png`. Saat mengganti foto, perbarui juga gambar sisi belakang kamera untuk perangkat tersebut.

Pilih **Save** dan periksa branch tujuan di GitHub. Jika integrasi Git Vercel aktif, perubahan pada branch produksi akan memicu build dan deployment otomatis. Untuk branch pratinjau, cek hasilnya di **Deployments** di Vercel sebelum menggabungkannya ke branch produksi. Sesudah deployment selesai, periksa konten yang berubah di situs, termasuk tautan CV jika PDF diganti.

Lihat [panduan awal Pages CMS](https://pagescms.org/docs/quick-start/), [cara kerja media](https://pagescms.org/docs/configuration/media/), dan [publikasi lewat Vercel](https://pagescms.org/docs/publishing/vercel/). Fitur penyuntingan dan unggah berkas tersedia di [paket gratis](https://pagescms.org/docs/billing/).

## Kenapa Pages CMS?

Untuk menambahkan posisi, mengganti CV, dan mengatur proyek pilihan, [Pages CMS](https://pagescms.org/) cukup dengan satu konfigurasi di GitHub. Perubahan perlu menunggu proses build sebelum terlihat di situs. Jika kamu ingin memakai konten yang sama di beberapa aplikasi atau membutuhkan editor khusus, [Sanity Studio](https://www.sanity.io/docs/studio/structure-tool) bisa jadi pilihan. Sanity menyimpan konten di [Content Lake](https://www.sanity.io/docs/content-lake), sehingga situs perlu integrasi untuk mengambil data dari sana.

## Pengembangan lokal

Gunakan Node.js 24 dan npm. Jalankan `npm ci` lalu `npm run dev` di direktori proyek. Jalankan `npm run lint` dan `npm run build` untuk memeriksa perubahan. Perintah `npm run preview` menyajikan hasil build lokal.

Berkas JSON di [src/content](src/content) mengikuti kolom di [.pages.yml](.pages.yml). Gambar dan PDF di [public](public) memakai alamat dari akar situs. Misalnya, `public/logos/transsion.svg` disimpan sebagai `/logos/transsion.svg` di JSON.
