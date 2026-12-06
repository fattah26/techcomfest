'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/utils/supabase/server'

export type LoginPayload = {
  identifier: string
  password: string
}

export type RegisterPayload = {
  name: string
  email: string
  phone: string
  password: string
  acceptTerms: boolean
}

export type AuthActionResult = {
  error?: string
  needsEmailVerification?: boolean
}

export async function loginAction(
  values: LoginPayload
): Promise<AuthActionResult> {
  const supabase = await createClient()
  let email = values.identifier.trim()

  // Jika input bukan format email, cari email berdasarkan username di tabel profiles
  if (!email.includes('@')) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('email')
      .eq('username', email)
      .single()

    if (!profile?.email) {
      return { error: 'Email/username atau password salah.' }
    }

    email = profile.email
  }

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password: values.password,
  })

  if (error) {
    if (error.message.includes('Invalid login credentials')) {
      return { error: 'Email/username atau password salah.' }
    }
    if (error.message.includes('Email not confirmed')) {
      return { error: 'Email belum diverifikasi. Silakan cek inbox emailmu.' }
    }
    return { error: error.message }
  }

  revalidatePath('/', 'layout')
  return {}
}

export async function registerAction(
  values: RegisterPayload
): Promise<AuthActionResult> {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.signUp({
    email: values.email.trim(),
    password: values.password,
    options: {
      // Simpan nama & nomor telepon ke user_metadata (aman tanpa perlu SMS provider)
      data: {
        full_name: values.name.trim(),
        phone: values.phone.trim(),
      },
      // Setelah klik link verifikasi email, route callback akan mengarahkan ke /onboarding/template
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/callback?next=/onboarding/template`,
    },
  })

  if (error) {
    if (error.message.toLowerCase().includes('rate limit')) {
      return {
        error: 'Batas pengiriman email sementara tercapai. Silakan coba beberapa saat lagi.',
      }
    }
    if (error.message.includes('User already registered')) {
      return { error: 'Email sudah terdaftar. Silakan masuk ke akunmu.' }
    }
    return { error: error.message }
  }

  // Deteksi email yang sudah terdaftar & terverifikasi (Supabase mengembalikan identities kosong)
  if (data.user && data.user.identities && data.user.identities.length === 0) {
    return { error: 'Email sudah terdaftar. Silakan masuk ke akunmu.' }
  }

  // Jika opsi "Confirm email" aktif di Supabase Dashboard, sesi belum langsung dibuat
  if (data.user && !data.session) {
    return { needsEmailVerification: true }
  }

  revalidatePath('/', 'layout')
  return {}
}

export type ForgotPasswordPayload = {
  email: string
}

export type ResetPasswordPayload = {
  password: string
}

export async function forgotPasswordAction(
  values: ForgotPasswordPayload
): Promise<AuthActionResult> {
  const supabase = await createClient()
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

  const { error } = await supabase.auth.resetPasswordForEmail(
    values.email.trim(),
    {
      redirectTo: `${siteUrl}/callback?next=/reset-password`,
    }
  )

if (error) {
  if (error.message.toLowerCase().includes('rate limit')) {
    return {
      error: 'Batas pengiriman email sementara tercapai. Silakan coba beberapa saat lagi.',
    }
  }
  if (error.message.includes('User already registered')) {
    return { error: 'Email sudah terdaftar. Silakan masuk ke akunmu.' }
  }
  return { error: error.message }
}

  return {}
}

export async function resetPasswordAction(
  values: ResetPasswordPayload
): Promise<AuthActionResult> {
  const supabase = await createClient()

  const { error } = await supabase.auth.updateUser({
    password: values.password,
  })

  if (error) {
    if (error.message.includes('New password should be different')) {
      return { error: 'Password baru tidak boleh sama dengan password lama.' }
    }
    if (error.message.includes('Auth session missing')) {
      return {
        error: 'Sesi pemulihan tidak valid atau sudah kedaluwarsa. Silakan minta tautan baru.',
      }
    }
    return { error: error.message }
  }

  // Hapus sesi pemulihan sementara agar pengguna login ulang dengan password baru
  await supabase.auth.signOut()

  revalidatePath('/', 'layout')
  return {}
}

export async function logoutAction(): Promise<AuthActionResult> {
  const supabase = await createClient()

  const { error } = await supabase.auth.signOut()

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/', 'layout')
  return {}
}