import { NextResponse } from 'next/server'
import { getAppDownload } from '@/lib/appDownload'

export const dynamic = 'force-dynamic'

/** /api/download sends the visitor straight to the latest APK saved in Supabase. No link yet = the download page. */
export async function GET(req: Request) {
  const app = await getAppDownload()
  return NextResponse.redirect(app ? app.url : new URL('/download', req.url), 302)
}
