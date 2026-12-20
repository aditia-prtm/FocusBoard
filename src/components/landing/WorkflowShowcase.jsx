import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BarChart3, CheckCircle2, Kanban, Timer } from 'lucide-react'

const STEPS = [
  {
    id: 'organize',
    number: '01',
    title: 'Pecah proyek jadi papan Kanban',
    summary:
      'Pisahkan tugas kuliah, skripsi, atau proyek pribadi ke papan masing-masing. Atur prioritas dan deadline agar tugas penting tidak tenggelam.',
    icon: Kanban,
  },
  {
    id: 'focus',
    number: '02',
    title: 'Nyalakan timer langsung dari tugas',
    summary:
      'Pilih satu kartu yang sedang dikerjakan lalu mulai sesi Pomodoro. Timer berbasis timestamp tetap akurat meski kamu berpindah tab atau memuat ulang halaman.',
    icon: Timer,
  },
  {
    id: 'track',
    number: '03',
    title: 'Lihat ritme fokus dan streak harian',
    summary:
      'Setiap sesi fokus minimal 1 menit dan tugas yang selesai otomatis masuk ke statistik 7 hari terakhir dan menjaga streak harianmu.',
    icon: BarChart3,
  },
]

const SAMPLE_BARS = [
  { day: 'Sen', pct: 45 },
  { day: 'Sel', pct: 70 },
  { day: 'Rab', pct: 35 },
  { day: 'Kam', pct: 85 },
  { day: 'Jum', pct: 60 },
  { day: 'Sab', pct: 95 },
  { day: 'Min', pct: 50 },
]

export default function WorkflowShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeStep = STEPS[activeIndex]

  return (
    <section
      id="cara-kerja"
      style={{
        background:
          'linear-gradient(180deg, #4B35C9 0%, #2C1C8A 22%, #1A105C 100%)',
      }}
      className="py-16 sm:py-24 text-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Alur kerja yang menjaga kamu tetap mulai dan selesai.
          </h2>
          <p className="mt-3 text-base text-[#D2CDF7]">
            Pilih setiap langkah untuk melihat bagaimana papan tugas, timer, dan statistik saling
            terhubung di FocusBoard.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Pemilih Langkah Interaktif */}
          <div className="lg:col-span-5 space-y-3" role="tablist" aria-label="Langkah penggunaan FocusBoard">
            {STEPS.map((step, index) => {
              const Icon = step.icon
              const isActive = index === activeIndex
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`relative w-full text-left rounded-2xl p-5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                    isActive
                      ? 'text-white'
                      : 'text-[#D2CDF7]/85 hover:bg-white/8 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="workflow-active-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      style={{
                        background:
                          'linear-gradient(160deg, rgba(40,28,140,0.88), rgba(22,14,88,0.92))',
                      }}
                      className="absolute inset-0 rounded-2xl border border-white/22 shadow-[0_12px_30px_rgba(5,2,30,0.35)]"
                    />
                  )}
                  <div className="relative z-10 flex items-start gap-4">
                    <span
                      className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 font-semibold text-sm ${
                        isActive
                          ? 'bg-[#F6C945] text-[#1A1250]'
                          : 'bg-white/10 border border-white/15 text-[#E4E0FF]'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="text-xs font-bold text-[#F6C945]">
                        Langkah {step.number}
                      </span>
                      <h3 className="text-base font-bold mt-0.5">{step.title}</h3>
                      <p className="text-sm mt-1.5 leading-relaxed opacity-90">{step.summary}</p>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Panggung Visual yang Berubah Sesuai Langkah */}
          <div className="lg:col-span-7">
            <div
              style={{
                background:
                  'linear-gradient(160deg, rgba(40,28,140,0.82), rgba(22,14,88,0.9))',
                boxShadow: '0 24px 60px rgba(5,2,30,0.45)',
              }}
              className="rounded-3xl border border-white/20 p-6 sm:p-8 min-h-[320px] flex flex-col justify-center"
            >
              <AnimatePresence mode="wait">
                {activeStep.id === 'organize' && (
                  <motion.div
                    key="organize"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                  >
                    {[
                      { col: 'To Do', items: ['Ringkas jurnal', 'Buat outline'], tone: 'bg-white/12 text-[#E4E0FF]' },
                      { col: 'Doing', items: ['Susun Bab 2'], tone: 'bg-[#F6C945]/20 text-[#F6C945]' },
                      { col: 'Done', items: ['Proposal disetujui'], tone: 'bg-[#34D399]/20 text-[#6EE7B7]' },
                    ].map((column) => (
                      <div
                        key={column.col}
                        className="rounded-2xl bg-[#120A45]/90 border border-white/12 p-3.5 space-y-2.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-white">{column.col}</span>
                          <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${column.tone}`}>
                            {column.items.length}
                          </span>
                        </div>
                        {column.items.map((item) => (
                          <div
                            key={item}
                            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-xs font-semibold text-[#E4E0FF]"
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeStep.id === 'focus' && (
                  <motion.div
                    key="focus"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4 max-w-md mx-auto w-full"
                  >
                    <div
                      style={{
                        background:
                          'linear-gradient(135deg, rgba(124,92,255,0.42), rgba(70,48,190,0.42))',
                      }}
                      className="rounded-2xl border border-[#F6C945]/45 text-white p-6 shadow-lg flex items-center justify-between gap-4"
                    >
                      <div>
                        <span className="text-xs font-bold text-[#F6C945]">Mode Fokus</span>
                        <p className="text-base font-bold mt-1">Susun Bab 2 Skripsi</p>
                        <p className="text-xs text-[#D2CDF7] mt-0.5">
                          Tersimpan otomatis saat selesai atau berhenti setelah 1 menit
                        </p>
                      </div>
                      <span className="text-3xl font-extrabold tabular-nums text-[#F6C945]">
                        25:00
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#D2CDF7] px-1">
                      <CheckCircle2 className="h-4 w-4 text-[#34D399] shrink-0" aria-hidden="true" />
                      <span>Durasi fokus dan istirahat bisa diatur di halaman Pengaturan.</span>
                    </div>
                  </motion.div>
                )}

                {activeStep.id === 'track' && (
                  <motion.div
                    key="track"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium text-[#D2CDF7]">
                          Pratinjau Grafik Fokus
                        </p>
                        <h4 className="text-base font-bold text-white">
                          Aktivitas 7 hari terakhir (ilustrasi)
                        </h4>
                      </div>
                      <span className="rounded-full bg-[#F6C945]/18 border border-[#F6C945]/40 text-[#F6C945] px-3 py-1 text-xs font-bold">
                        Streak Harian
                      </span>
                    </div>
                    <div className="h-40 flex items-end gap-3 pt-4">
                      {SAMPLE_BARS.map((bar, idx) => (
                        <div key={bar.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${bar.pct}%` }}
                            transition={{ duration: 0.45, delay: idx * 0.05, ease: 'easeOut' }}
                            className={`w-full max-w-[36px] rounded-t-lg ${
                              idx === 5 ? 'bg-[#F6C945]' : 'bg-[#8F82F5]'
                            }`}
                          />
                          <span className="text-xs text-[#D2CDF7]">{bar.day}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
