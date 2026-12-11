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

**Demo satu minit:** pilih Rumah Kita → buka peti sejuk → pilih kuih → letak atas pinggan → hidang kepada Amin → tukar pakaian di Almari → pergi ke Rumah Hana, Masjid atau Taman dari peta. Ketik objek 3D atau guna butang tindakan. Boleh seret buah dari peti sejuk ke pinggan dan hidang; jika sasaran tak sah, kedudukan asal kekal. Pilihan disimpan pada pelayar/peranti yang sama.

## GitHub Pages

Settings → Pages → Source: **GitHub Actions**. Workflow `.github/workflows/pages.yml` menguji dan membina `dist/` untuk penerbitan pada `main`. Vite menggunakan base `/sini-sana/`. Tiada backend, akaun, telemetri atau aset luar.
