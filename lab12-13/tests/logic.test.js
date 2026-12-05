import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateCategory, validateTransaction, validateFilters, parseId } from '../lib/validation.js';
import { buildFilterQuery } from '../lib/query.js';
import { getTotals } from '../lib/format.js';
import { readBody } from '../lib/http.js';

const mockDb = { prepare: () => ({ get: id => id === 1 ? { type: 'expense' } : undefined }) };
const transaction = { amount: 25, category_id: 1, date: '2026-12-05', comment: '  Книги  ', type: 'expense' };

test('valid category and trimming', () => assert.deepEqual(validateCategory({name:'  Еда ',type:'expense'}).value,{name:'Еда',type:'expense'}));
test('invalid category', () => assert.ok(validateCategory({name:' ',type:'income'}).error));
test('valid transaction', () => assert.deepEqual(validateTransaction(transaction,mockDb).value,{amount:25,category_id:1,date:'2026-12-05',comment:'Книги'}));
test('invalid sum and category', () => { assert.ok(validateTransaction({...transaction,amount:-1},mockDb).error); assert.ok(validateTransaction({...transaction,category_id:99},mockDb).error); });
test('incompatible type and invalid calendar date', () => { assert.ok(validateTransaction({...transaction,type:'income'},mockDb).error); assert.ok(validateTransaction({...transaction,date:'2026-02-30'},mockDb).error); });
test('filter validation', () => { assert.deepEqual(validateFilters({category_id:'1',type:'expense'}).value,{category_id:1,type:'expense'}); assert.ok(validateFilters({from:'2026-12-05',to:'2026-12-01'}).error); });
test('SQL filters use bound parameters', () => { const {sql,params}=buildFilterQuery({category_id:1,type:'expense',from:'2026-12-01',to:'2026-12-05'}); assert.match(sql,/WHERE t\.category_id = \? AND c\.type = \? AND t\.date >= \? AND t\.date <= \?/); assert.deepEqual(params,[1,'expense','2026-12-01','2026-12-05']); });
test('no filters', () => { const {sql,params}=buildFilterQuery({}); assert.ok(!sql.includes('WHERE')); assert.deepEqual(params,[]); });
test('parse ID', () => { assert.equal(parseId('17'),17); assert.equal(parseId('0'),null); assert.equal(parseId('x'),null); });
test('summary', () => assert.deepEqual(getTotals([{type:'income',amount:100},{type:'expense',amount:30}]),{income:100,expense:30,balance:70}));
test('invalid JSON', async () => { const result=await readBody(new Request('http://localhost',{method:'POST',body:'{'})); assert.ok(result.error); });
