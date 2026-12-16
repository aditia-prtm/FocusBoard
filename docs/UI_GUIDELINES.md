# UI GUIDELINES — FocusBoard

> Panduan tampilan agar konsisten, baik dibuat manual maupun oleh AI Agent. Semua styling memakai Tailwind utility.

## 1. Prinsip

1. **Bersih dan fokus**: banyak ruang kosong, sedikit dekorasi. Aplikasi ini untuk bekerja, bukan hiasan.
2. **Konsisten**: pakai komponen di `components/ui/`; jangan membuat gaya tombol/input baru.
3. **Selalu ada umpan balik**: loading, sukses, error, dan kondisi kosong.
4. **Mobile dulu**: rancang untuk 360px, lalu perluas ke desktop.

## 2. Warna

Gunakan palet Tailwind bawaan (jangan membuat warna acak).

| Peran | Light | Dark |
|-------|-------|------|
| Latar halaman | `bg-slate-50` | `dark:bg-slate-950` |
| Permukaan (kartu, modal) | `bg-white` | `dark:bg-slate-900` |
| Border | `border-slate-200` | `dark:border-slate-800` |
| Teks utama | `text-slate-900` | `dark:text-slate-100` |
| Teks sekunder | `text-slate-500` | `dark:text-slate-400` |
| Aksen utama | `indigo-600` (hover `indigo-700`) | `indigo-500` |
| Sukses | `emerald-600` | `emerald-400` |
| Peringatan | `amber-500` | `amber-400` |
| Bahaya / terlambat | `red-600` | `red-400` |

**Prioritas tugas**
| Prioritas | Badge |
|-----------|-------|
| low | abu/slate |
| medium | amber |
| high | red |

**Warna proyek (preset)**: `#6366f1`, `#06b6d4`, `#10b981`, `#f59e0b`, `#ef4444`, `#ec4899`, `#8b5cf6`, `#64748b`.

## 3. Tipografi dan jarak

- Font: sistem (`font-sans` bawaan Tailwind). Tidak perlu font eksternal.
- Judul halaman `text-2xl font-semibold`; judul seksi `text-lg font-medium`; isi `text-sm` atau `text-base`; keterangan `text-xs text-slate-500`.
- Jarak memakai skala Tailwind kelipatan 2 atau 4 (`p-4`, `gap-3`, `space-y-6`).
- Sudut: `rounded-lg` untuk kartu/input, `rounded-xl` untuk modal, `rounded-full` untuk badge.
- Bayangan tipis saja (`shadow-sm`); gunakan border untuk memisahkan.

## 4. Komponen dasar (`components/ui/`)

| Komponen | Varian / catatan |
|----------|------------------|
| `Button` | `primary`, `secondary`, `ghost`, `danger`; ukuran `sm`, `md`; prop `loading` menampilkan spinner dan menonaktifkan tombol |
| `Input` | label di atas, pesan error merah di bawah |
| `Modal` | tutup dengan `Esc`, klik latar, dan tombol X; fokus masuk ke modal saat terbuka |
| `ConfirmDialog` | untuk semua aksi hapus; tombol `danger` |
| `Spinner` | satu ukuran kecil dan satu ukuran layar penuh |
| `EmptyState` | ikon + judul + deskripsi singkat + tombol aksi |

## 5. Pola per area

**Layout**
- Desktop: sidebar kiri lebar tetap (`w-60`), konten di kanan dengan `max-w-6xl`.
- Mobile: sidebar tersembunyi, dibuka lewat tombol menu; header atas sederhana.

**Kanban**
- Tiga kolom lebar sama (`min-w-72`), scroll horizontal di layar kecil.
- Header kolom: nama + jumlah kartu. Kolom Done sedikit lebih redup.
- `TaskCard`: judul (maks. 2 baris), badge prioritas, badge deadline, progres subtugas `2/5`. Kartu yang diseret diberi bayangan dan sedikit miring (`DragOverlay`).
- Kolom kosong tampil kotak putus-putus "Tarik tugas ke sini".

**Badge deadline**
- Normal: abu. Hari ini: amber. **Terlambat**: merah dengan teks "Terlambat".

**Timer (`FocusBar`)**
- Bar tipis di bagian bawah layar (mobile) atau atas konten (desktop): nama tugas, sisa waktu `mm:ss` berfont tabular (`tabular-nums`), tombol berhenti.
- Mode istirahat memakai warna emerald, mode fokus memakai indigo.

**Dashboard dan statistik**
- `StatCard`: angka besar `text-3xl font-semibold`, label kecil di bawahnya.
- Grafik recharts memakai warna aksen; tooltip dan sumbu mengikuti mode gelap.

## 6. State yang wajib ada di setiap halaman

| State | Tampilan |
|-------|----------|
| Loading | Spinner atau skeleton (`animate-pulse`) |
| Kosong | `EmptyState` dengan ajakan aksi |
| Error | Pesan ramah + tombol "Coba lagi"; error aksi berupa toast |
| Sukses aksi | Toast singkat (maks. 3 detik) |

## 7. Aksesibilitas dasar

- Semua tombol ikon punya `aria-label`.
- Kontras teks memadai di mode terang dan gelap.
- Elemen interaktif punya state fokus yang terlihat (`focus-visible:ring-2`).
- Modal menjebak fokus dan bisa ditutup dengan `Esc`.
- Jangan mengandalkan warna saja: badge prioritas dan terlambat juga memuat teks.

## 8. Teks antarmuka

- Bahasa Indonesia, singkat, ramah. Contoh: "Proyek Baru", "Mulai Fokus", "Belum ada tugas. Tambahkan yang pertama!".
- Konfirmasi hapus menyebut dampaknya: "Menghapus proyek ini juga menghapus semua tugasnya."