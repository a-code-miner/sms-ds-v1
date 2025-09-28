// lib/financeApi.js
import api from './api'

export const financeApi = {
    // Incomes
    getIncomes: () => api.get('/incomes'),
    getIncomeById: (id) => api.get(`/incomes/${id}`),
    createIncome: (data) => api.post('/incomes', data),
    updateIncome: (id, data) => api.put(`/incomes/${id}`, data), // fixed endpoint

    // Expenses
    getExpenses: () => api.get('/expenses'),
    getExpenseById: (id) => api.get(`/expenses/${id}`),
    createExpense: (data) => api.post('/expenses', data),
    updateExpense: (id, data) => api.put(`/expenses/${id}`, data),

    // Combined financial data (fetch incomes and expenses and merge)
    getAllFinancialData: async () => {
        const [incomesRes, expensesRes] = await Promise.all([
            api.get('/incomes'),
            api.get('/expenses')
        ]);
        const incomes = (incomesRes.data || []).map(i => ({ ...i, type: 'income' }));
        const expenses = (expensesRes.data || []).map(e => ({ ...e, type: 'expense' }));
        // Sort by created_at descending (if available)
        const all = [...incomes, ...expenses].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        return all;
    },
};