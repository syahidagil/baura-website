import { NextRequest, NextResponse } from 'next/server'
import { query } from '@/lib/db'
import type { Product, ApiResponse } from '@/types'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const category  = searchParams.get('category')
    const featured  = searchParams.get('featured')
    const available = searchParams.get('available')

    let sql    = 'SELECT * FROM products WHERE is_active = 1'
    const params: unknown[] = []

    if (category && ['segar', 'beku', 'olahan', 'fillet'].includes(category)) {
      sql += ' AND category = ?'
      params.push(category)
    }

    if (featured === '1') {
      sql += ' AND is_featured = 1'
    }

    if (available === '1') {
      sql += " AND availability = 'available'"
    }

    sql += ' ORDER BY is_featured DESC, id ASC'

    const products = await query<Product>(sql, params)

    return NextResponse.json<ApiResponse<Product[]>>({
      success: true,
      data:    products,
    })

  } catch (err) {
    console.error('[API /products] Error:', err)
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Gagal mengambil data produk.' },
      { status: 500 }
    )
  }
}
