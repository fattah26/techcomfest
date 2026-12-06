## Alur Register

```mermaid
sequenceDiagram
    actor User
    participant UI as RegisterForm (Client)
    participant Action as registerAction (Server)
    participant Supa as Supabase Auth
    participant SMTP as Gmail SMTP

    User->>UI: Isi form & klik Daftar
    UI->>Action: Kirim RegisterPayload
    Action->>Supa: supabase.auth.signUp()
    Supa->>SMTP: Kirim tautan verifikasi
    SMTP-->>User: Email masuk ke inbox
    Supa-->>Action: Return data user (session: null)
    Action-->>UI: Return { needsEmailVerification: true }
    UI-->>User: Tampilkan notifikasi cek email

    User->>UI: Klik tautan verifikasi di email
    UI->>Supa: GET /callback?code=...&next=/onboarding/template
    Supa-->>UI: Tukar code jadi cookie sesi & redirect
```

## Alur Login

```mermaid
sequenceDiagram
    actor User
    participant UI as LoginForm (Client)
    participant Action as loginAction (Server)
    participant DB as Tabel profiles
    participant Supa as Supabase Auth

    User->>UI: Isi email/username & password, klik Masuk
    UI->>Action: Kirim LoginPayload

    alt Input tidak mengandung "@" (Username)
        Action->>DB: Select email where username = input
        alt Username tidak ditemukan
            DB-->>Action: Data kosong
            Action-->>UI: Return { error: "Email/username atau password salah." }
            UI-->>User: Tampilkan pesan error
        else Username ditemukan
            DB-->>Action: Return email milik user
        end
    end

    Action->>Supa: signInWithPassword(email, password)

    alt Kredensial salah atau email belum diverifikasi
        Supa-->>Action: Return AuthError
        Action-->>UI: Return { error: pesanTerjemahan }
        UI-->>User: Tampilkan pesan error
    else Login berhasil
        Supa-->>Action: Set cookie sesi aktif
        Action->>Action: revalidatePath("/", "layout")
        Action-->>UI: Return {}
        UI-->>User: Redirect ke /dashboard
    end
```

### Kontrak Fungsi `loginAction(values)`
- **Lokasi:** `app/(auth)/actions.ts`
- **Request (`LoginPayload`):**
  | Field | Tipe | Wajib | Keterangan |
  | :--- | :--- | :---: | :--- |
  | `identifier` | `string` | Ya | Email terdaftar atau `username` dari tabel `profiles` |
  | `password` | `string` | Ya | Password akun pengguna |
- **Response (`AuthActionResult`):** `{}` jika sukses, atau `{ error: string }` jika kredensial salah / email belum dikonfirmasi.

## Alur Lupa & Reset Password

```mermaid
sequenceDiagram
    actor User
    participant ForgotUI as ForgotPasswordForm
    participant ResetUI as ResetPasswordForm
    participant LoginUI as LoginForm
    participant Action as Server Actions
    participant Supa as Supabase Auth
    participant SMTP as Gmail SMTP

    Note over User,SMTP: Fase 1 — Permintaan Tautan Reset Password
    User->>ForgotUI: Masukkan email & klik Kirim Tautan
    ForgotUI->>Action: forgotPasswordAction(email)
    Action->>Supa: resetPasswordForEmail(email, redirectTo /callback?next=/reset-password)
    Supa->>SMTP: Kirim email pemulihan
    SMTP-->>User: Tautan reset masuk ke inbox
    Action-->>ForgotUI: Return {}
    ForgotUI-->>User: Tampilkan notifikasi cek email

    Note over User,LoginUI: Fase 2 — Penggantian Password Baru
    User->>Supa: Klik tautan di email (GET /callback?code=...&next=/reset-password)
    Supa-->>ResetUI: Tukar code jadi sesi pemulihan sementara & redirect
    User->>ResetUI: Isi password baru & klik Simpan
    ResetUI->>Action: resetPasswordAction(password)
    Action->>Supa: updateUser({ password })

    alt Password sama dengan yang lama atau sesi kedaluwarsa
        Supa-->>Action: Return AuthError
        Action-->>ResetUI: Return { error: pesanTerjemahan }
        ResetUI-->>User: Tampilkan pesan error
    else Password berhasil diperbarui
        Action->>Supa: signOut() (hapus sesi pemulihan sementara)
        Action-->>ResetUI: Return {}
        ResetUI->>LoginUI: Redirect ke /login?reset=success
        LoginUI-->>User: Tampilkan banner "Password berhasil diperbarui"
    end
```

### Kontrak Fungsi Pemulihan Password
- **`forgotPasswordAction({ email })`:** Mengirim email pemulihan melalui SMTP. Mengembalikan `{}` saat sukses atau `{ error: string }` jika terkena *rate limit*.
- **`resetPasswordAction({ password })`:** Memperbarui password menggunakan sesi pemulihan aktif, lalu memanggil `supabase.auth.signOut()` agar pengguna wajib login ulang memakai password baru.