import { NextResponse } from 'next/server';

export const config = {
  matcher: '/:path*',
};

export function middleware() {
  const html = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>503 Service Unavailable</title>
        <style>
          body { font-family: system-ui, sans-serif; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; background: #fafafa; color: #333; text-align: center; }
          h1 { font-size: 2rem; margin-bottom: 0.5rem; }
          p { color: #666; }
        </style>
      </head>
      <body>
        <div>
          <h1>503 Service Unavailable</h1>
          <p>The server is temporarily unable to service your request. Please try again later.</p>
        </div>
      </body>
    </html>
  `;

  return new NextResponse(html, {
    status: 503,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Retry-After': '3600',
    },
  });
}