import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CheckSquare } from 'lucide-react'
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
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 p-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center space-y-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-semibold text-xl text-slate-900 dark:text-slate-100"
          >
            <span className="h-8 w-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
              <CheckSquare className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>FocusBoard</span>
          </Link>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
            Buat akun baru
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Mulai atur proyek dan sesi fokusmu secara gratis.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4"
        >
          {formError && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/50 px-3 py-2 text-xs text-red-700 dark:text-red-300"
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

        <p className="text-center text-sm text-slate-500 dark:text-slate-400">
          Sudah punya akun?{' '}
          <Link
            to="/login"
            className="font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
          >
            Masuk di sini
          </Link>
        </p>
      </div>
    </div>
  )
}
