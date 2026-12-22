import { NextResponse, type NextRequest } from 'next/server';
export const dynamic = 'force-dynamic';
/** País del visitante por IP (header de Vercel). Solo se usa para ordenar los logos del carrusel «Confían en nosotros». */
export function GET(req: NextRequest) {
  const c = (req.headers.get('x-vercel-ip-country') ?? '').toUpperCase();
  return NextResponse.json({ country: /^[A-Z]{2}$/.test(c) ? c : null }, { headers: { 'Cache-Control': 'private, no-store' } });
}
