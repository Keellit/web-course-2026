import { listTransactions, createTransaction } from '../../../lib/repository.js';
import { validateFilters, validateTransaction } from '../../../lib/validation.js';
import { getDb } from '../../../lib/db.js';
import { json, fail, serverError, readBody } from '../../../lib/http.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const query = Object.fromEntries(new URL(request.url).searchParams);
    const { value, error } = validateFilters(query);
    if (error) return fail(error);
    return json(listTransactions(value));
  } catch (error) { return serverError(error); }
}
export async function POST(request) {
  try {
    const parsed = await readBody(request);
    if (parsed.error) return fail(parsed.error);
    const { value, error } = validateTransaction(parsed.body, getDb());
    if (error) return fail(error);
    return json(createTransaction(value), 201);
  } catch (error) { return serverError(error); }
}
