import { AnimatePresence, motion } from 'framer-motion'

export default function LoadingScreen({ isVisible = true, message = 'Menyiapkan ruang fokusmu...' }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="focusboard-loading-screen"
          role="status"
          aria-live="polite"
          aria-label={message}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background:
              'radial-gradient(60% 50% at 50% 42%, rgba(70, 49, 201, 0.45) 0%, rgba(70, 49, 201, 0) 70%), linear-gradient(180deg, #0c0733 0%, #140c46 100%)',
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 text-white overflow-hidden"
        >
          {/* Ombak halus di bawah */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-24 sm:h-32 opacity-70"
          >
            <path
              d="M0 70 C 240 20, 480 20, 720 60 S 1200 110, 1440 50 L1440 160 L0 160Z"
              fill="#2c1f95"
              opacity="0.65"
            />
            <path
              d="M0 110 C 300 70, 600 80, 900 105 S 1300 130, 1440 100 L1440 160 L0 160Z"
              fill="#4631c9"
            />
          </svg>

          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center gap-5 text-center"
          >
            {/* Logo dengan cincin orbit berputar */}
            <div className="relative flex items-center justify-center w-24 h-24">
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 96 96"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 w-full h-full"
              >
                <circle
                  cx="48"
                  cy="48"
                  r="44"
                  fill="none"
                  stroke="rgba(245, 197, 66, 0.35)"
                  strokeWidth="2.5"
                  strokeDasharray="10 8"
                  strokeLinecap="round"
                />
                <circle cx="48" cy="4" r="4" fill="#f5c542" />
              </motion.svg>

              <div className="w-16 h-16 rounded-2xl bg-[#1a1150] border border-[#3b2cb0] shadow-xl flex items-center justify-center p-2.5">
                <img
                  src="/favicon.png"
                  alt="FocusBoard"
                  width={44}
                  height={44}
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <img
                src="/logo-horizontal-dark.png"
                alt="FocusBoard"
                width={158}
                height={30}
                className="h-7 w-auto mx-auto object-contain"
              />
              <p className="text-sm font-medium text-[#c9c2f5]">{message}</p>
            </div>

            {/* Indikator progress */}
            <div className="w-44 h-1.5 rounded-full bg-[#1a1150] border border-[#2f2380] overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                className="h-full w-1/2 rounded-full bg-[#f5c542]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
