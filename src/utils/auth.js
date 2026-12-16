const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateAuthFields(email, password) {
  const errors = {}
  const trimmedEmail = email.trim()

  if (!trimmedEmail) {
    errors.email = 'Email wajib diisi.'
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Format email tidak valid.'
  }

  if (!password) {
    errors.password = 'Kata sandi wajib diisi.'
  } else if (password.length < 6) {
    errors.password = 'Kata sandi minimal 6 karakter.'
  }

  return errors
}

export function formatAuthError(error) {
  const message = error?.message || ''
  if (message.includes('Invalid login credentials')) {
    return 'Email atau kata sandi salah.'
  }
  if (message.includes('User already registered')) {
    return 'Email ini sudah terdaftar. Silakan masuk.'
  }
  if (message.includes('Email not confirmed')) {
    return 'Email belum dikonfirmasi. Cek kotak masuk atau matikan Confirm email di Supabase.'
  }
  return message || 'Terjadi kesalahan. Silakan coba lagi.'
}
