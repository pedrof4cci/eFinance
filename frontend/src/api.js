import axios from 'axios';

const api = axios.create();

// ── Helpers ──────────────────────────────────────────────────────────────────
const buildParams = (start, end) => {
  const p = {};
  if (start) p.start = start;
  if (end)   p.end   = end;
  return p;
};

// ── Reads (with optional date range filter) ───────────────────────────────────
export const getCreditExpenses = (start, end) =>
  api.get('/expense/credit', { params: buildParams(start, end) }).then(r => r.data);

export const getDebitExpenses = (start, end) =>
  api.get('/expense/debit', { params: buildParams(start, end) }).then(r => r.data);

export const getDeposits = (start, end) =>
  api.get('/deposits', { params: buildParams(start, end) }).then(r => r.data);

// ── Writes ────────────────────────────────────────────────────────────────────
export const createCreditExpense = (data) => api.post('/expense/credit', data).then(r => r.data);
export const createDebitExpense  = (data) => api.post('/expense/debit',  data).then(r => r.data);
export const createDeposit       = (data) => api.post('/deposits',        data).then(r => r.data);

// ── Updates ───────────────────────────────────────────────────────────────────
export const updateCreditExpense = (id, data) => api.put(`/expense/credit/${id}`, data).then(r => r.data);
export const updateDebitExpense  = (id, data) => api.put(`/expense/debit/${id}`,  data).then(r => r.data);
export const updateDeposit       = (id, data) => api.put(`/deposits/${id}`,        data).then(r => r.data);

// ── Types ─────────────────────────────────────────────────────────────────────
export const getExpenseTypes  = () => api.get('/type/expense').then(r => r.data);
export const getDepositTypes  = () => api.get('/type/deposit').then(r => r.data);
export const getSavingTypes   = () => api.get('/type/eco').then(r => r.data);

export const createExpenseType = (data) => api.post('/type/expense', data).then(r => r.data);
export const createDepositType = (data) => api.post('/type/deposit', data).then(r => r.data);
export const createSavingType  = (data) => api.post('/type/eco',     data).then(r => r.data);

// ── Savings (Economias) ───────────────────────────────────────────────────────
export const getSavings    = (start, end) =>
  api.get('/economias', { params: buildParams(start, end) }).then(r => r.data);

export const createSaving  = (data)      => api.post('/economias',        data).then(r => r.data);
export const updateSaving  = (id, data)  => api.put(`/economias/${id}`,   data).then(r => r.data);
export const deleteSaving  = (id)        => api.delete(`/economias/${id}`);

// ── Deletes ───────────────────────────────────────────────────────────────────
export const deleteCreditExpense = (id) => api.delete(`/expense/credit/${id}`);
export const deleteDebitExpense  = (id) => api.delete(`/expense/debit/${id}`);
export const deleteDeposit       = (id) => api.delete(`/deposits/${id}`);

// ── Auth ──────────────────────────────────────────────────────────────────────
export const authLogin    = (data) => api.post('/auth/login',    data).then(r => r.data);
export const authRegister = (data) => api.post('/auth/register', data).then(r => r.data);

export default api;
