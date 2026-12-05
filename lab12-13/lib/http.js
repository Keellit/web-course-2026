export function json(data, status = 200) {
  return Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
}
export function fail(error, status = 400) { return json({ error }, status); }
export function serverError(error) {
  console.error(error);
  return fail('Внутренняя ошибка сервера.', 500);
}
export async function readBody(request) {
  try { return { body: await request.json() }; }
  catch { return { error: 'Некорректное тело JSON.' }; }
}
