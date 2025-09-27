// lib/financeApi.js
import api from './api'

export const financeApi = {
    // Incomes
    getIncomes: () => api.get('/costs/incomes'),
    getIncomeById: (id) => api.get(`/costs/incomes/${id}`),
    createIncome: (data) => api.post('/costs/incomes', data),
    updateIncome: (id, data) => api.put(`/costs/incomes/${id}`, data),

    // Expenses
    getExpenses: () => api.get('/costs/expenses'),
    getExpenseById: (id) => api.get(`/costs/expenses/${id}`),
    createExpense: (data) => api.post('/costs/expenses', data),
    updateExpense: (id, data) => api.put(`/costs/expenses/${id}`, data),

    // Combined financial data
    getAll: () => api.get('/costs'),
}