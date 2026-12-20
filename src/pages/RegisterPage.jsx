import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MotionConfig, motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { useAuth } from '../contexts/AuthContext.jsx'
import { formatAuthError, validateAuthFields } from '../utils/auth.js'
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'

export default function RegisterPage() {
  const { signUp } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setFormError('')

    const fieldErrors = validateAuthFields(email, password)
    setErrors(fieldErrors)
    if (Object.keys(fieldErrors).length > 0) return

    setSubmitting(true)
    try {
      const data = await signUp(email.trim(), password)
      if (data.session) {
        toast.success('Akun berhasil dibuat!')
        navigate('/', { replace: true })
      } else {
        toast.success('Pendaftaran berhasil! Silakan cek email untuk verifikasi.')
        navigate('/login', { replace: true })
      }
    } catch (err) {
      const msg = formatAuthError(err)
      setFormError(msg)
      toast.error(msg)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-[#110738] via-[#190d4a] to-[#0f072e] text-white p-4">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-sm space-y-6"
        >
          <div className="text-center space-y-2">
            <Link
              to="/"
              aria-label="FocusBoard Beranda"
              className="inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-lg p-1"
            >
              <img
                src="/logo-horizontal-dark.png"
                alt="FocusBoard"
                width={189}
                height={36}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <h1 className="text-2xl font-bold text-white">Buat akun baru</h1>
            <p className="text-sm text-indigo-200/80">
              Mulai atur proyek dan sesi fokusmu secara gratis.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-indigo-400/20 bg-[#1b0e52] p-6 shadow-xl space-y-4"
          >
            {formError && (
              <div
                role="alert"
                className="rounded-xl border border-red-400/40 bg-red-950/60 px-3 py-2 text-xs text-red-200"
              >
                {formError}
              </div>
            )}

            <Input
              label="Email"
              type="email"
              autoComplete="email"
              placeholder="nama@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
            />

            <Input
              label="Kata Sandi"
              type="password"
              autoComplete="new-password"
              placeholder="Minimal 6 karakter"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
            />

            <Button type="submit" loading={submitting} className="w-full">
              Daftar
            </Button>
          </form>

          <p className="text-center text-sm text-indigo-200/80">
            Sudah punya akun?{' '}
            <Link
              to="/login"
              className="font-semibold text-[#f5c542] hover:text-[#f7cf5e]"
            >
              Masuk di sini
            </Link>
          </p>
        </motion.div>
      </div>
    </MotionConfig>
  )
}
