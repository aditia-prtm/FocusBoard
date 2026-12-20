import { Link, useNavigate } from 'react-router-dom'
import { MotionConfig, motion } from 'framer-motion'
import { ArrowLeft, Home } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext.jsx'

const STARS = [
  { top: '10%', left: '8%', size: 3, delay: 0 },
  { top: '18%', left: '34%', size: 2, delay: 1.1 },
  { top: '14%', left: '82%', size: 3, delay: 2.0 },
  { top: '36%', left: '14%', size: 2, delay: 0.7 },
  { top: '52%', left: '88%', size: 3, delay: 1.6 },
  { top: '66%', left: '22%', size: 2, delay: 2.5 },
  { top: '74%', left: '72%', size: 2, delay: 0.4 },
]

export default function NotFoundPage() {
  const { user } = useAuth()
  const navigate = useNavigate()

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={{
          background:
            'radial-gradient(60% 45% at 50% 40%, rgba(70, 49, 201, 0.45) 0%, rgba(70, 49, 201, 0) 70%), linear-gradient(180deg, #0e0830 0%, #140c46 100%)',
        }}
        className="relative min-h-screen flex flex-col overflow-hidden text-white"
      >
        {/* Bintang dekoratif */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {STARS.map((star, idx) => (
            <motion.span
              key={idx}
              style={{
                top: star.top,
                left: star.left,
                width: star.size,
                height: star.size,
              }}
              animate={{ opacity: [0.25, 0.9, 0.25] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: star.delay,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-white"
            />
          ))}
        </div>

        {/* Ombak 2 lapis */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-28 sm:h-36"
        >
          <path
            d="M0 70 C 240 20, 480 20, 720 60 S 1200 110, 1440 50 L1440 160 L0 160Z"
            fill="#2c1f95"
            opacity="0.7"
          />
          <path
            d="M0 110 C 300 70, 600 80, 900 105 S 1300 130, 1440 100 L1440 160 L0 160Z"
            fill="#4631c9"
          />
        </svg>

        <header className="relative z-10 max-w-6xl w-full mx-auto px-5 py-6 sm:px-8 flex items-center justify-between">
          <Link
            to="/"
            aria-label="FocusBoard Beranda"
            className="flex items-center rounded-lg p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542]"
          >
            <img
              src="/logo-horizontal-dark.png"
              alt="FocusBoard"
              width={168}
              height={32}
              className="h-8 w-auto object-contain"
            />
          </Link>
        </header>

        <main className="relative z-10 flex-1 flex items-center justify-center px-5 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-md w-full rounded-3xl border border-[#2f2490] bg-[#1a1060]/90 p-7 sm:p-9 text-center shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md space-y-5"
          >
            {/* Maskot + Balon Bicara */}
            <div className="flex flex-col items-center gap-2">
              <div className="px-3.5 py-1.5 rounded-full bg-white text-[#1a1040] text-xs font-bold shadow-md">
                Halaman ini belum ada di peta!
              </div>
              <motion.svg
                viewBox="0 0 80 92"
                aria-hidden="true"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-20 h-[92px] drop-shadow-lg"
              >
                <path d="M40 18C30 4 14 6 12 14c10 6 22 6 28 4Z" fill="#22c55e" />
                <path d="M40 18C50 4 66 6 68 14c-10 6-22 6-28 4Z" fill="#22c55e" />
                <rect x="38" y="16" width="4" height="10" rx="2" fill="#16a34a" />
                <ellipse cx="40" cy="82" rx="22" ry="7" fill="#6d5ce8" />
                <circle cx="40" cy="54" r="28" fill="#3fe0c5" />
                <circle cx="30" cy="50" r="5.5" fill="#fff" />
                <circle cx="50" cy="50" r="5.5" fill="#fff" />
                <circle cx="31" cy="51" r="2.6" fill="#1b1060" />
                <circle cx="51" cy="51" r="2.6" fill="#1b1060" />
                <circle cx="32" cy="50" r=".9" fill="#fff" />
                <circle cx="52" cy="50" r=".9" fill="#fff" />
                <circle cx="40" cy="61" r="3" fill="#1b1060" />
                <circle cx="22" cy="60" r="3.5" fill="#ff8fb1" opacity=".7" />
                <circle cx="58" cy="60" r="3.5" fill="#ff8fb1" opacity=".7" />
              </motion.svg>
            </div>

            <div className="space-y-2">
              <p className="text-6xl sm:text-7xl font-extrabold tracking-tight text-[#f5c542] leading-none">
                404
              </p>
              <h1 className="text-2xl font-extrabold text-white">
                Halaman tidak ditemukan
              </h1>
              <p className="text-sm text-[#c9c2f5] leading-relaxed">
                Alamat yang kamu tuju mungkin salah ketik, sudah dipindahkan, atau belum tersedia.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
              <Link
                to="/"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#f5c542] hover:bg-[#ffd45f] text-[#1a1040] text-sm font-bold shadow-[0_4px_0_#c99a1c] active:translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Home className="h-4 w-4" aria-hidden="true" />
                <span>{user ? 'Ke Dashboard' : 'Ke Beranda'}</span>
              </Link>

              <button
                type="button"
                onClick={() => navigate(-1)}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 h-11 px-5 rounded-xl border border-[#3b2cb0] bg-[#120a35] hover:bg-[#221783] text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Kembali</span>
              </button>
            </div>
          </motion.div>
        </main>
      </div>
    </MotionConfig>
  )
}
