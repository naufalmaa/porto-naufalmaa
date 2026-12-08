# TASKS — Case study Geosurvai di portofolio

Pelacak pekerjaan untuk halaman proyek Geosurvai. Aturan kerja:

- Setiap commit dan push dikonfirmasi dulu.
- Screenshot dan video hanya dari lingkungan demo (operator fiktif, nilai biaya disamarkan). Tidak ada data klien.
- Isi proyek disimpan di database, jadi `git push` hanya mengubah kode dan aset. Isi artikel berubah lewat `pnpm seed:geosurvai`.

## Selesai

- [x] Review artikel lama terhadap kondisi aplikasi sekarang (stack, klaim fitur, kerahasiaan aset)
- [x] Artikel baru `public/asset/article/geosurvai-v3.md`: Zara sebagai inti cerita, migrasi PPDM 3.9, evaluasi 43/45 di data demo
- [x] Judul: "Geosurvai: Exploration Oversight, Rebuilt on Data and AI"
- [x] Thumbnail kartu (`cover.webp`, 16:9) dan gambar Open Graph (`og.jpg`, 1200x630) sesuai judul
- [x] Aset baru: 21 gambar WebP, 2 video MP4 (tur 30 detik, demo Zara); folder aset turun dari 53 MB ke 3,7 MB
- [x] `Presentation1.pptx` dan folder `raw` dikeluarkan dari `public/` (tidak lagi bisa diunduh dari situs)
- [x] Halaman proyek: daftar isi, perkiraan waktu baca, panel fakta, carousel bercaption, video, deretan angka, diagram (`flow`, `pipeline`, `arch`, `glossary`, `callout`), kartu "Next case study", metadata dan Open Graph per halaman
- [x] Beranda dan daftar proyek dirender dinamis, jadi seed langsung terlihat tanpa deploy ulang
- [x] Seed script divalidasi (marker, anchor, file aset), membuat backup baris lama, lalu membaca ulang hasil tulis
- [x] Baris Impact baru di `src/data/impact.ts`

## Berikutnya

- [x] Push 1 ke `master` (f401dd8) dan deploy Vercel
- [x] `pnpm seed:geosurvai` ke database produksi
- [x] Halaman live menampilkan judul dan artikel baru
- [x] Push 2: hapus 20 gambar PNG lama dari `public/asset/projects/geosurvai/` (tidak dipakai artikel live)

## Catatan

- Bagian Impact di `src/data/impact.ts` diimpor di beranda tetapi belum ditampilkan di halaman mana pun.
- `public/asset/projects/geoporto/` masih memuat `Presentation1.pptx` dan folder `raw`; dibiarkan sampai GeoPorto versi baru.
- Markup artikel (marker `[VIDEO: ...]`, `[CAROUSEL: ...]`, blok ` ```flow `, dst.) dijelaskan di komentar `src/lib/article.ts`. Cek artikel tanpa database: `pnpm check:article`.

---

# TASKS — Case study Proview di portofolio

Source (hanya referensi): `D:\Naufal\Working Folder\Project\waviv_product\waviv_nav_pro\proview_production`, branch `demo-ver`. Screenshot dan video hanya dari DB demo `proview_production_demo_anon` (PT Nusa Hulu Energi, fiktif). Klien boleh disebut "Production & Operation Team, PHE OSES", data tetap demo. Proposal: https://claude.ai/artifact/N8qg7xpEzwVaqkcYCTm4dF

## Selesai

- [x] Review repo Proview: riwayat git per kontributor, dokumen fitur, catatan model EWS, rencana anonimisasi
- [x] Proposal disetujui (sudut cerita EWS, struktur, wireframe); saran 5 (tautan silang dengan Geosurvai) tidak dipakai
- [x] Jumlah baris produksi dihitung di DB non-anonim: 11.384.923 baris harian per sumur, 1970–2025
- [x] Metrik model dicek ulang di DB demo: base rate 14 hari 4,8%, presisi pada ambang 0,10 sebesar 23,8% (sekitar 5x)
- [x] Capture dari demo lokal: 13 screenshot WebP, grafik model, video cover dan video Zara (MP4), cover 16:9, og.jpg; scan nama asli 0 temuan
- [x] Artikel `public/asset/article/proview-v1.md` dan `src/scripts/seed-proview.ts` + `pnpm seed:proview`; `pnpm check:article` dan type-check lolos
- [x] Dokumen fitur di repo Proview dikoreksi
- [x] Review oleh Naufal; commit dan push ke `master` (d6b68bb), deploy Vercel
- [x] `pnpm seed:proview` ke database produksi, halaman live dicek (desktop dan ponsel: tanpa error, gambar dan video termuat)
- [x] Dokumen fitur di-commit di repo Proview, branch `demo-ver` (6722614)

## Berikutnya

- [ ] Push branch `demo-ver` repo Proview (kalau diminta)

## Catatan

- Akun admin demo lokal `portfolio-demo@waviv.test` dibuat di `proview_production_demo_anon` untuk capture.
- Halaman Upload Data kosong di demo (tidak ada riwayat upload), jadi tidak dipakai di artikel.

---

# TASKS — Case study SafeView (AI CSMS) di portofolio

Source (hanya referensi): `D:\Naufal\Working Folder\Project\PHE_AI_Product_HSE\apps-fullstack`, branch `fullstack-ver` (kode tidak diubah). Screenshot dan video dari demo SafeView lokal `safeview_hse_demo` (PT Nusa Hulu Energi, fiktif). Nama kontraktor, nomor kontrak, alamat server, dan isi rubrik tidak dipublikasikan. Proposal: https://claude.ai/artifact/F8ujAcnmJCGgMaQythTDsQ · Rencana perbaikan: https://claude.ai/artifact/HEWEVWqs4HFKT6KZNiBCLG

Keputusan Naufal:
- 2026-11-15: nama produk SafeView; angka data asli boleh sebagai rasio; Naufal PIC aplikasi, Toto Sugito dan Fahira satu tim; sudah dipakai di produksi; SafeView = modul HSE Waviv Nav Pro, tanpa tautan silang; featured, di bawah Proview.
- 2026-11-16: judul "SafeView: Safety, People, and Documents, with AI as a Peer Assistant"; PHE OSES cukup disebut (tidak di cover); posisi HSE berbasis keselamatan yang juga cocok untuk HR (bagian pendek "Beyond HSE"); re-run AI di demo dengan dokumen sintetis 3/6/10 (boleh ubah skor evaluator demo, rubrik terkalibrasi, cukup lokal).

## Selesai

- [x] Review repo HSE dan proposal; jawaban 8 pertanyaan terbuka
- [x] Demo dijalankan lokal (backend :3100, frontend :5174 mode demo, mesin AI :8002)
- [x] Artikel `public/asset/article/safeview-v1.md`, `src/scripts/seed-safeview.ts` + `pnpm seed:safeview`
- [x] Review pertama Naufal; rencana perbaikan disetujui
- [x] Backup DB demo (`.archive/safeview-demo-backup/safeview_hse_demo-20261116.dump`) dan `uploads_demo` (55 MB)
- [x] Rubrik terkalibrasi v5 diimpor ke DB demo sebagai versi aktif
- [x] 29 PDF sintetis tiga tingkat untuk Nusa-1 `10-10-2026 - PB` (9 tingkat 10, 12 tingkat 6, 8 tingkat 3; 3.4, 4.4, 7.2 berupa pindaian); skor evaluator disesuaikan (total 66,6); cache ekstraksi folder dihapus
- [x] Re-run AI mode Menyeluruh 29 elemen: 32 menit; AI 10 di 5 elemen, 6 di 14, 3 di 10; 24/29 sama dengan evaluator, 28/29 dalam satu tingkat; 5 yang meleset semuanya lebih ketat (3.2, 3.5, 6.2, 6.4, 8.1)
- [x] Capture ulang dari DB demo: 10 layar AI, `tiers.webp` (tiga tingkat), `tour.mp4` 33 detik, `ai-run.mp4` 24 detik, cover dan og.jpg dengan judul baru; folder aset 3,5 MB
- [x] Artikel diperbarui: judul, Overview (PHE OSES disebut sekali), panel fakta, bagian "Beyond HSE", paragraf demo tiga tingkat; `pnpm check:article` dan type-check lolos
- [x] Pratinjau lokal (`porto_preview`, `next dev` :3005): desktop dan ponsel tanpa error, tanpa scroll horizontal, kedua video termuat

## Rilis 2026-11-16

- [x] Review dan izin publish dari Naufal
- [x] Commit 2ea9de1 dan push ke `master` (remote `porto-naufalmaa`); deploy Vercel menyajikan aset baru
- [x] `pnpm seed:safeview` ke database produksi (dry run dulu; baris baru, jadi tidak ada backup)
- [x] Halaman live dicek: beranda, `/projects`, `/projects/safeview`; desktop dan ponsel tanpa error, tanpa scroll horizontal, kedua video dan semua aset 200

## Berikutnya

- [ ] Push 2: perbarui TASKS.md ini (izin dulu)

## Catatan

- Angka data asli yang dipakai: 278 berkas dan 49% pindaian, 19/29 sama persis dan 27/29 dalam satu tingkat, mode cepat 5 menjadi 11 dari 29 (in-sample, disebut di artikel), 7/7 keyakinan >= 0,85. Angka demo (24/29) tidak dipakai sebagai klaim akurasi, karena dokumennya dirancang.
- Pembuat dokumen sintetis: skrip di scratchpad sesi (`make_tiered_docs.py`), tidak masuk repo mana pun.
- Saat menyalakan backend demo, percobaan pertama memuat `.env` bawaan, sehingga pemeriksaan skema otomatis backend sempat berjalan di `pheview_hse`. Setelah itu backend dijalankan dengan `--env-file=.env.demo`. Rubrik v5 dibaca (read-only) dari `pheview_hse`.
- Repo HSE punya 3 berkas berubah yang belum di-commit (`.env.demo.example` backend dan csms-ai, `.env.demo` frontend); tidak disentuh.

---

# TASKS — Revamp halaman tab (Home, Geoscience, Data & AI, Beyond Work)

Panduan: `docs/portfolio-improvement/Portfolio_Website_Improvement_Guide.md` (riset di `docs/portfolio-improvement/research-notes/`). Tidak ada perubahan skema atau seed: cara tiap proyek ditampilkan per tab ada di `src/data/showcase.ts`.

## Selesai (belum di-commit)

- [x] Navigasi: link `/admin/login` dihapus dari header publik (halaman admin tetap ada lewat URL)
- [x] Resume mengarah ke `public/asset/resume/CV_Naufal_MA_Data_Scientist_ML.pdf` (file lama tetap ada)
- [x] `src/data/showcase.ts`: urutan (Proview, SafeView, Geosurvai, GeoPorto), status, peran, satu baris hasil, dan teks + anchor per lens; AMIGA Robot Admin dan riset MCP hub sebagai item eksternal
- [x] `src/lib/showcase.ts` + `src/components/portfolio/ProjectCard.tsx`: daftar proyek bersama untuk semua tab; proyek baru dari DB tetap muncul lewat tag
- [x] Home: headline, positioning, status "open to", proof track 4 angka (link ke bagian artikel), 3 lens, case studies, How I work
- [x] Geoscience: intro baru, "Where geology changed the model" (4 keputusan domain), timeline baru selaras CV, chips tanpa Mining/Resource Modeling
- [x] Data & AI: tabel kapabilitas (hasil, metode, link bukti), chips baru, prinsip kerja
- [x] Beyond Work: klaim kosong dihapus, "Now learning" (roadmap traditional ML), AMIGA + riset MCP + GeoPorto
- [x] Placeholder di `src/data/*.ts` dihapus; `/geoscience/[slug]` dan `/data-ai/[slug]` redirect ke `/projects/[slug]`
- [x] Footer CTA, metadata situs
- [x] Skills di `.claude/skills` (lihat `skills-lock.json`)
- [x] `tsc --noEmit` lolos; render lokal desktop + 390 px tanpa scroll horizontal dan tanpa error console

## Berikutnya

- [ ] Review Naufal, lalu commit dan push ke `master`
- [ ] Cek halaman live setelah deploy Vercel
- [ ] Bio dan pin repo GitHub
- [ ] Update "Now learning" tiap langkah roadmap selesai (`src/app/beyond-work/page.tsx`)
- [ ] Opsional: daftar isi artikel tidak tampil dua kali di desktop

---

# TASKS — Experience di Home

Usulan: https://claude.ai/artifact/MV5g5c1kZT2QoADMzG9EcM

- [x] Isi dikumpulkan dari CV di `public/asset/resume/` (LinkedIn menolak dibaca otomatis)
- [x] Usulan dan preview kolom profil
- [x] Jawaban Naufal: isi dari PDF LinkedIn, tanpa IPK, tanpa tautan sertifikat, highlight tertutup
- [x] `src/data/experience.ts` (dari PDF LinkedIn 2026-12-01) dan `src/components/portfolio/ExperiencePanel.tsx`
- [x] Home: kolom kiri tidak sticky, Experience, Education, Certifications, publikasi, penghargaan, bahasa, JSON-LD `Person`
- [x] Geoscience: bagian Experience dihapus, tautan ke `/#experience`
- [x] Type-check lolos; render lokal desktop dan 400 px tanpa scroll horizontal dan tanpa error baru
- [x] Izin commit dan push ke `master`, lalu cek halaman live

## Proposal desain dan copy (2026-12-01)

- [x] Review desain (ui-ux-pro-max, frontend-design) dan copy (copywriting), proposal di Claude Doc
- [ ] Fase 1: font (Times New Roman karena `--font-sans` sirkular), tab di HP, Experience setelah karya di HP, chevron highlight
- [ ] Fase 2: identitas visual (font, palet batimetri, motif kontur, label sentence case, kartu jadi baris)
- [ ] Fase 3: copy sesuai opsi yang dipilih

---

# TASKS — Case study AMIGA Robot Admin di portofolio

Source (hanya referensi): `D:\Naufal\Personal\Own Project\belajar\main-alkademi\hackathon-main\AMIGA-ADMIN-ROBOT-TIM11-` (kode tidak diubah). Screenshot dan video dari DB demo lokal `amiga_portfolio_demo` (`seed.py`: PT Klien Alpha/Beta, invoice fiktif dari `samples/invoices`, `samples/pajak`, `samples/dss_sintetis`). **Jangan pakai `samples/test_case_amiga/`** (voucher contoh owner, kemungkinan dokumen asli). Rencana: https://claude.ai/artifact/6dWwUZ2wJtmweWbFAXBxtB

Keputusan Naufal (2026-12-08):
- Judul "AMIGA Robot Admin: From Hackathon Win to a Finance Team's Daily Tool".
- Peran: Naufal membangun aplikasi end to end; disebut "Lead AI & Full-stack Engineer". Mr. Ishak, Mr. Ali, Mr. Suryaman disebut sebagai rekan tim untuk brainstorming dan menentukan alur.
- AMIGA boleh disebut. Juara: keterangan dari sertifikat Alkademi (Juara Hackathon Final Project, Pelatihan Fase 3: Project Based Learning 2026, 12–16 Okt 2026, Bandung), ditulis 1st of 12 teams.
- Status "Hackathon" dan "In production" (dipakai AMIGA sehari-hari). Angka: target PRD, disebut sebagai target.
- Repo publik tidak perlu ditangani sekarang. Tab Data & AI saja, tetap di beranda paling bawah. Daftar sertifikasi tidak diubah.

## Selesai

- [x] Review repo AMIGA, riset web MAIN dan AMIGA, rencana + 8 pertanyaan terbuka (dijawab Naufal)
- [x] DB demo `amiga_portfolio_demo` (terpisah dari DB dev), 19 pengajuan fiktif dibaca AI (OpenAI), 12 voucher, satu kasus SoD; tanggal disebar 3 minggu untuk grafik tren
- [x] Capture: 13 screenshot WebP 1600x1000, video tur 37 detik (MP4, 760 KB), `cover.webp`, `og.jpg`, poster; folder aset 2,1 MB; scan nama asli 0 temuan
- [x] Artikel `public/asset/article/amiga-v1.md`, `src/scripts/seed-amiga.ts` + `pnpm seed:amiga` (priority 90, tag data-ai)
- [x] `showcase.ts`: AMIGA jadi case study (beranda paling bawah, tab Data & AI, tanpa Beyond Work); status bisa lebih dari satu (`StatusChip` menampilkan beberapa chip)
- [x] `pnpm check:article` dan type-check lolos; render lokal (DB `porto_preview`) beranda, Data & AI, artikel desktop dan ponsel: tanpa error, gambar dan video termuat

## Berikutnya

- [x] Review Naufal; commit dan push ke `master` (90611c6), deploy Vercel
- [x] `pnpm seed:amiga` ke database produksi, halaman live dicek: beranda, Data & AI, `/projects/amiga-robot-admin`; desktop dan ponsel tanpa error, gambar dan video termuat

## Catatan

- Repo AMIGA di GitHub (halvrenvaire) publik dan memuat `samples/test_case_amiga/`; Naufal memutuskan dibiarkan dulu. Case study tidak menautkan GitHub.
- Demo EC2 di README akan dimatikan; tidak ada tautan demo live.
- Sertifikat AWS Certified AI Practitioner terbit 27 Okt 2026, berlaku sampai 27 Okt 2029.
- Script capture (Playwright + Chrome) dan data demo ada di scratchpad sesi, bukan di repo.
