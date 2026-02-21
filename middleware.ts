import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// kalau tak Kalau tak guna → biar middleware simple & valid. Guna code bawah ni sahaja
export function middleware(request: NextRequest) {
  return NextResponse.next()
}

