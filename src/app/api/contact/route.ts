import { NextRequest, NextResponse } from 'next/server'
import { execute } from '@/lib/db'
import type { ApiResponse } from '@/types'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, phone, subject, message } = body

    // ─── Validation ───────────────────────────────────────────────────────────
    if (!name || !email || !subject || !message) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Field name, email, subject, dan message wajib diisi.' },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Format email tidak valid.' },
        { status: 400 }
      )
    }

    if (message.length > 5000) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Pesan terlalu panjang (maksimum 5000 karakter).' },
        { status: 400 }
      )
    }

    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]
               ?? req.headers.get('x-real-ip')
               ?? null

    // ─── Insert to DB ─────────────────────────────────────────────────────────
    const result = await execute(
      `INSERT INTO contacts (name, email, phone, subject, message, ip_address)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        name.trim(),
        email.trim().toLowerCase(),
        phone?.trim() || null,
        subject.trim(),
        message.trim(),
        ip,
      ]
    )

    return NextResponse.json<ApiResponse>({
      success: true,
      message: 'Pesan berhasil dikirim.',
      data:    { id: result.insertId },
    })

  } catch (err) {
    console.error('[API /contact] Error:', err)
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Terjadi kesalahan server. Silakan coba lagi.' },
      { status: 500 }
    )
  }
}
