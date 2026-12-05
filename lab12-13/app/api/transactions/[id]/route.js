import { findTransaction, updateTransaction, deleteTransaction } from '../../../../lib/repository.js';
import { validateTransaction, parseId } from '../../../../lib/validation.js';
import { getDb } from '../../../../lib/db.js';
import { json, fail, serverError, readBody } from '../../../../lib/http.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const missing = () => fail('Операция не найдена.', 404);

export async function GET(request, { params }) {
  try {
    const id = parseId((await params).id);
    if (id === null) return fail('Некорректный ID операции.');
    const item = findTransaction(id);
    return item ? json(item) : missing();
  } catch (error) { return serverError(error); }
}
export async function PUT(request, { params }) {
  try {
    const id = parseId((await params).id);
    if (id === null) return fail('Некорректный ID операции.');
    if (!findTransaction(id)) return missing();
    const parsed = await readBody(request);
    if (parsed.error) return fail(parsed.error);
    const { value, error } = validateTransaction(parsed.body, getDb());
    if (error) return fail(error);
    const item = updateTransaction(id, value);
    return item ? json(item) : missing();
  } catch (error) { return serverError(error); }
}
export async function DELETE(request, { params }) {
  try {
    const id = parseId((await params).id);
    if (id === null) return fail('Некорректный ID операции.');
    return deleteTransaction(id) ? json({ success: true }) : missing();
  } catch (error) { return serverError(error); }
}
