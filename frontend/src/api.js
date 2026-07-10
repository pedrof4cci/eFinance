import axios from 'axios';

const api = axios.create();

export const getCreditExpenses = () => api.get('/expense/credit').then(res => res.data);
export const getDebitExpenses = () => api.get('/expense/debit').then(res => res.data);
export const getDeposits = () => api.get('/deposits').then(res => res.data);

export const createCreditExpense = (data) => api.post('/expense/credit', data).then(res => res.data);
export const createDebitExpense = (data) => api.post('/expense/debit', data).then(res => res.data);
export const createDeposit = (data) => api.post('/deposits', data).then(res => res.data);

export const getExpenseTypes = () => api.get('/type/expense').then(res => res.data);
export const getDepositTypes = () => api.get('/type/deposit').then(res => res.data);

export const createExpenseType = (data) => api.post('/type/expense', data).then(res => res.data);
export const createDepositType = (data) => api.post('/type/deposit', data).then(res => res.data);

export const deleteCreditExpense = (id) => api.delete(`/expense/credit/${id}`);
export const deleteDebitExpense = (id) => api.delete(`/expense/debit/${id}`);
export const deleteDeposit = (id) => api.delete(`/deposits/${id}`);

export default api;
