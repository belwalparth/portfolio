export function GET() {
  return Response.json({ status: 'ok', service: 'parth-portfolio' }, {
    headers: { 'Cache-Control': 'no-store' },
  });
}
