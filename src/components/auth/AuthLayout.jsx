import { Link } from 'react-router-dom'
import { MotionConfig, motion } from 'framer-motion'
import { ArrowLeft, Lock } from 'lucide-react'

const STARS = [
  { top: '7%', left: '8%', size: 3, delay: 0 },
  { top: '14%', left: '38%', size: 2, delay: 1.2 },
  { top: '20%', left: '85%', size: 3, delay: 2.1 },
  { top: '34%', left: '16%', size: 2, delay: 0.6 },
  { top: '48%', left: '6%', size: 2, delay: 2.8 },
  { top: '56%', left: '78%', size: 3, delay: 1.7 },
  { top: '68%', left: '91%', size: 2, delay: 0.3 },
  { top: '78%', left: '24%', size: 2, delay: 3.1 },
  { top: '10%', left: '68%', size: 2, delay: 2.4 },
]

function MascotSvg({ className = '' }) {
  return (
    <svg viewBox="0 0 80 92" aria-hidden="true" className={className}>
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
      <path
        d="M33 61q7 7 14 0"
        stroke="#1b1060"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="22" cy="60" r="3.5" fill="#ff8fb1" opacity=".7" />
      <circle cx="58" cy="60" r="3.5" fill="#ff8fb1" opacity=".7" />
    </svg>
  )
}

export default function AuthLayout({
  eyebrow,
  titlePrefix,
  titleAccent,
  subtitle,
  footerText,
  footerLinkText,
  footerLinkTo,
  children,
}) {
  return (
    <MotionConfig reducedMotion="user">
      <div
        style={{
          background:
            'radial-gradient(55% 45% at 50% 35%, rgba(70, 49, 201, 0.42) 0%, rgba(70, 49, 201, 0) 70%), linear-gradient(180deg, #0e0830 0%, #140c46 100%)',
        }}
        className="relative min-h-screen overflow-hidden text-white flex flex-col"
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

        {/* Ombak 2 lapis di bagian bawah */}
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

        <div className="relative z-10 flex-1 flex flex-col max-w-6xl w-full mx-auto px-5 py-6 sm:px-8">
          <header className="flex items-center justify-between gap-4">
            <Link
              to="/"
              aria-label="FocusBoard, kembali ke beranda"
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
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-sm font-semibold text-[#b3acf0] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Beranda</span>
            </Link>
          </header>

          <main className="flex-1 flex flex-col items-center justify-center py-8 sm:py-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-[440px]"
            >
              <div className="text-center">
                <p className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#3fe0c5]">
                  {eyebrow}
                </p>

                <h1 className="mt-2 text-3xl sm:text-[40px] leading-[1.2] font-extrabold tracking-[-0.025em] text-white">
                  {titlePrefix}{' '}
                  <span className="relative inline-block text-[#f5c542]">
                    {titleAccent}
                    <svg
                      viewBox="0 0 120 8"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="absolute left-0 -bottom-2 w-full h-2"
                    >
                      <path
                        d="M1 4c6-5 12-5 18 0s12 5 18 0 12-5 18 0 12 5 18 0 12-5 18 0 12 5 18 0 8-3 10-2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </span>
                </h1>

                <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#a79df0]">
                  {subtitle}
                </p>
              </div>

              <div className="relative mt-12">
                {/* Maskot kecil mengintip di pojok kanan atas kartu form */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-[52px] right-6 z-10 w-16 pointer-events-none"
                >
                  <MascotSvg className="w-full h-auto drop-shadow-lg" />
                </motion.div>

                <div className="rounded-3xl border border-[#2f2490] bg-[#1a1060]/90 p-6 sm:p-8 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md">
                  {children}
                </div>
              </div>

              <p className="mt-6 text-center text-sm text-[#a79df0]">
                {footerText}{' '}
                <Link
                  to={footerLinkTo}
                  className="font-bold text-[#f5c542] hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542]"
                >
                  {footerLinkText}
                </Link>
              </p>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#8a7fe0]">
                <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Datamu terlindungi, hanya kamu yang bisa mengaksesnya.</span>
              </p>
            </motion.div>
          </main>
        </div>
      </div>
    </MotionConfig>
  )
}
