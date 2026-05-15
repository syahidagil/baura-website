import { NextRequest, NextResponse } from 'next/server'
import { execute } from '@/lib/db'
import type { ApiResponse } from '@/types'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const {
      company_name,
      contact_name,
      email,
      phone,
      country        = 'Indonesia',
      inquiry_type   = 'domestic',
      products_interested,
      quantity_kg,
      message,
    } = body

    // ─── Validation ───────────────────────────────────────────────────────────
    if (!company_name || !contact_name || !email || !phone || !message) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Field wajib tidak boleh kosong.' },
        { status: 400 }
      )
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Format email tidak valid.' },
        { status: 400 }
      )
    }

    // Sanitize and prepare products JSON
    const productsJson = Array.isArray(products_interested)
      ? JSON.stringify(products_interested)
      : null

    // Get IP address
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]
               ?? req.headers.get('x-real-ip')
               ?? null

    // ─── Insert to DB ─────────────────────────────────────────────────────────
    const result = await execute(
      `INSERT INTO inquiries
        (company_name, contact_name, email, phone, country, inquiry_type,
         products_interested, quantity_kg, message, ip_address)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        company_name.trim(),
        contact_name.trim(),
        email.trim().toLowerCase(),
        phone.trim(),
        country.trim(),
        inquiry_type,
        productsJson,
        quantity_kg ? parseFloat(quantity_kg) : null,
        message.trim(),
        ip,
      ]
    )

    // ─── Optional: Send email notification ────────────────────────────────────
    // await sendInquiryEmail({ ...body, id: result.insertId })

    return NextResponse.json<ApiResponse>({
      success: true,
      message: 'Inquiry berhasil dikirim.',
      data:    { id: result.insertId },
    })

  } catch (err) {
    console.error('[API /inquiry] Error:', err)
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Terjadi kesalahan server. Silakan coba lagi.' },
      { status: 500 }
    )
  }
}

export async function GET() {
  // Simple health check / method not allowed for public
  return NextResponse.json({ message: 'Method not allowed' }, { status: 405 })
}
