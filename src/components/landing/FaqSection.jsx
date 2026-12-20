import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const FAQ_ITEMS = [
  {
    id: 'timer-tab',
    question: 'Apakah timer tetap berjalan kalau saya pindah tab atau refresh halaman?',
    answer:
      'Ya. Timer FocusBoard menghitung sisa waktu berdasarkan timestamp mulai yang tersimpan di browser, bukan hitungan interval biasa. Saat tab dibuka lagi atau halaman dimuat ulang, sisa waktu tetap akurat.',
  },
  {
    id: 'stopped-early',
    question: 'Bagaimana kalau saya menghentikan timer di tengah jalan?',
    answer:
      'Jika sesi fokus sudah berjalan minimal 1 menit, durasi yang sudah dilewati tetap disimpan ke riwayat fokus. Jika dihentikan sebelum 1 menit, sesi tidak dicatat agar statistik tetap bersih.',
  },
  {
    id: 'overdue-rule',
    question: 'Kapan sebuah tugas ditandai Terlambat?',
    answer:
      'Tugas otomatis mendapat penanda Terlambat berwarna merah ketika tanggal deadline sudah lewat dari hari ini dan statusnya belum berada di kolom Done. Begitu dipindahkan ke Done, penanda langsung hilang.',
  },
  {
    id: 'privacy-rls',
    question: 'Apakah proyek dan tugas saya bisa dilihat pengguna lain?',
    answer:
      'Tidak. Setiap tabel di database dilindungi Row Level Security per akun, sehingga hanya akun yang sedang login yang bisa membaca dan mengubah proyek, tugas, serta sesi fokusnya sendiri.',
  },
]

export default function FaqSection() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id)

  return (
    <section
      id="faq"
      style={{
        background: 'linear-gradient(180deg, #191059 0%, #120A44 100%)',
      }}
      className="py-16 sm:py-24 text-white"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Pertanyaan yang sering muncul
          </h2>
          <p className="mt-2 text-base text-[#D2CDF7]">
            Detail cara kerja timer, status tugas, dan keamanan data di FocusBoard.
          </p>
        </motion.div>

        <div className="divide-y divide-white/15 border-y border-white/15">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id
            const panelId = `faq-panel-${item.id}`
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-lg"
                >
                  <span className="text-base font-bold text-white">{item.question}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="shrink-0 text-[#F6C945]"
                  >
                    <ChevronDown className="h-5 w-5" aria-hidden="true" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-sm sm:text-base text-[#D2CDF7] leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
