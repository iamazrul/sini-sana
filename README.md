# Sini Sana

Prototaip bebas untuk meneroka sebuah kejiranan Malaysia. Empat lokasi boleh dikunjungi; Rumah Kita ada dapur, pakaian dan susun atur yang disimpan dalam pelayar.

## Mula di Windows atau macOS/Linux

Pasang Node.js 24. Dari folder projek, jalankan:

```sh
npm ci
npm test
npm run dev
```

Buka URL yang Vite paparkan (biasanya http://localhost:5173/sini-sana/). Untuk bina versi produksi, jalankan `npm run build`, kemudian `npm run preview`.

**Demo satu minit:** pilih Rumah Kita → buka peti sejuk → pilih kuih → letak atas pinggan → hidang kepada Amin → tukar pakaian di Almari → pergi ke Rumah Hana, Masjid atau Taman dari peta. Dapur Rumah Kita menggunakan pelekat 2D interaktif (SVG, tanpa WebGL). Ketik makanan untuk membawanya sambil leret antara ruang. Ketik meja atau lantai untuk meletak, atau ketik mulut Amin atau Sara untuk suap terus. Anda juga boleh seret makanan dan mengambil semula makanan yang diletakkan. Pinggan tidak wajib. Rumah Kita memenuhi ruang pelayar tanpa panel permainan. Leret di lantai atau dinding untuk bergerak antara Dapur, Meja makan dan Ruang tamu. Sentuh peta kecil di dinding dapur untuk keluar. Sentuh almari atau kopiah di ruang tamu untuk tukar pakaian atau aksesori Sara. Pengguna papan kekunci boleh guna Escape untuk keluar. Semasa menyeret makanan, tahan dekat tepi paparan untuk bergerak perlahan. Peti sejuk berayun, pelekat terangkat bila dipilih/diseret, dan watak mengunyah. Sasaran tak sah tidak mengubah keadaan. Butang tindakan dan pilihan kurang gerakan kekal tersedia. Peta dan lokasi lain kekal sebagai diorama 3D dengan butang tindakan sebagai pilihan sandaran. Pilihan disimpan pada pelayar/peranti yang sama.

## GitHub Pages

Settings → Pages → Source: **GitHub Actions**. Workflow `.github/workflows/pages.yml` menguji dan membina `dist/` untuk penerbitan pada `main`. Vite menggunakan base `/sini-sana/`. Tiada backend, akaun, telemetri atau aset luar.
