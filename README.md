# Panduan sholat jenazah

Panduan interaktif tata cara sholat jenazah, langkah demi langkah dari niat, empat takbir, sampai salam, dengan bacaan pendek dalam tulisan Arab, latin, dan artinya.

## Fitur

- Figur beranimasi yang memperagakan gerakan: angkat tangan saat takbir, sedekap, dan menoleh saat salam.
- Mode praktik otomatis dengan pengatur waktu tiap langkah (tombol putar/jeda, tombol panah, atau spasi).
- Kuis hafalan tujuh soal dengan umpan balik langsung.
- Dalil hadis (teks Arab, terjemahan, dan nomor riwayat) di setiap langkah dan di ringkasan, dengan catatan jika suatu bacaan bersandar pada pendapat ulama.
- Pilihan jenazah laki-laki atau perempuan: akhiran doa (*-hu* / *-hā*) dan denah posisi imam ikut berubah.
- Pilihan peran imam atau makmum untuk lafaz niat.
- Tampilkan atau sembunyikan latin dan arti, serta mode hafalan.
- Ringkasan rukun, perbedaan dengan sholat biasa, dan cara menyusul bagi makmum masbuk.

## Cara membuka

Satu berkas HTML tanpa build. Buka `index.html` langsung di peramban.

## Catatan

Tata cara dan bacaan mengikuti praktik mazhab Syafi'i yang umum di Indonesia, dengan bacaan terpendek yang sah. Untuk perbedaan pendapat atau bacaan yang lebih panjang, tanyakan kepada ustaz setempat.

## Pratinjau pose Canva

`pratinjau/pose-canva.html` adalah pratinjau peraga gerakan dari ilustrasi Canva (berdiri, takbir, sedekap). Gambarnya masih versi kecil beresolusi rendah, dan pose salam menyusul. Aplikasi utama tetap `index.html`.

## Pasang di iPhone

Aplikasi ini adalah web app yang bisa dipasang (PWA): punya ikon sendiri, terbuka layar penuh, dan tetap bisa dipakai tanpa internet setelah dibuka sekali.

1. Buka alamat aplikasi di **Safari**.
2. Ketuk tombol **Bagikan** (atau ••• lalu Bagikan).
3. Pilih **Tambah ke Layar Utama**, lalu **Tambah**.
4. Buka aplikasinya sekali dari layar utama selagi ada internet.

File pendukung: `manifest.webmanifest`, `sw.js` (cache offline), `icons/`, dan `fonts/` (font disimpan lokal supaya teks Arab tetap tampil tanpa internet). Naikkan `VERSION` di `sw.js` setiap kali file berubah.
