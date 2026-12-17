import { NextResponse } from 'next/server';

// Email sending is disabled: the Gmail credentials used here were exposed
// publicly and abused to send spam. Re-enable only with fresh credentials
// stored outside git, plus rate limiting and a captcha.
export async function POST() {
  return NextResponse.json(
    { error: 'The contact form is temporarily disabled.' },
    { status: 503 }
  );
}
