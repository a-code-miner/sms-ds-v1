// app/(protected)/dashboard/finance/page.jsx
'use client'
import { useState, useEffect } from 'react'
// import { mockFinanceApi } from '@/lib/mockApi'
import Table from '@/components/ui/Table'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import Button from '@/components/ui/Button'
import IncomeForm from '@/components/finance/IncomeForm'
import ExpenseForm from '@/components/finance/ExpenseForm'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import { financeApi } from '@/lib/financeApi'

export default function FinanceDashboard() {
    const [financialData, setFinancialData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchFinancialData = async () => {
            try {
                setLoading(true)
                const allData = await financeApi.getAllFinancialData();
                setFinancialData(allData);
            } catch (err) {
                setError(err?.response?.data?.message || err.message || 'خطای شبکه یا سرور')
            } finally {
                setLoading(false)
            }
        }
        fetchFinancialData();
    }, [])


    const [showIncomeForm, setShowIncomeForm] = useState(false)
    const [showExpenseForm, setShowExpenseForm] = useState(false)

    if (loading) return <LoadingSpinner />
    if (error) return <div className="text-red-600">خطا: {error}</div>

    const columns = [
        { header: 'نوع', accessor: 'type', cell: (row) => row.type === 'income' ? 'درآمد' : 'هزینه' },
        { header: 'مبلغ', accessor: 'quantity', cell: (row) => `${row.quantity.toLocaleString()} افغانی` },
        { header: 'دلیل', accessor: 'reason' },
        { header: 'تاریخ', accessor: 'created_at' },
    ]

    const totalIncome = financialData
        .filter(item => item.type === 'income')
        .reduce((sum, item) => sum + item.quantity, 0)

    const totalExpense = financialData
        .filter(item => item.type === 'expense')
        .reduce((sum, item) => sum + item.quantity, 0)

    const netProfit = totalIncome - totalExpense

    const handleAddIncome = () => {
        setShowIncomeForm(true)
        setShowExpenseForm(false)
    }
    const handleAddExpense = () => {
        setShowExpenseForm(true)
        setShowIncomeForm(false)
    }
    const handleIncomeSubmit = async (data) => {
        try {
            setLoading(true);
            const res = await financeApi.createIncome(data);
            setFinancialData([{ ...res.data, type: 'income' }, ...financialData]);
            setShowIncomeForm(false);
        } catch (err) {
            setError(err?.response?.data?.message || err.message || 'خطا در ثبت درآمد');
        } finally {
            setLoading(false);
        }
    }
    const handleExpenseSubmit = async (data) => {
        try {
            setLoading(true);
            const res = await financeApi.createExpense(data);
            setFinancialData([{ ...res.data, type: 'expense' }, ...financialData]);
            setShowExpenseForm(false);
        } catch (err) {
            setError(err?.response?.data?.message || err.message || 'خطا در ثبت هزینه');
        } finally {
            setLoading(false);
        }
    }

    return (
        <ProtectedRoute requiredRole="finance_manager">
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">داشبورد مالی</h1>
                    <div className="flex space-x-4 space-x-reverse">
                        <Button onClick={handleAddIncome}>افزودن درآمد</Button>
                        <Button variant="secondary" onClick={handleAddExpense}>افزودن هزینه</Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-green-100 dark:bg-green-900 p-4 rounded-lg">
                        <h3 className="text-lg font-semibold text-green-800 dark:text-green-200">کل درآمد</h3>
                        <p className="text-2xl font-bold text-green-800 dark:text-green-200">
                            {totalIncome.toLocaleString()} افغانی
                        </p>
                    </div>

                    <div className="bg-red-100 dark:bg-red-900 p-4 rounded-lg">
                        <h3 className="text-lg font-semibold text-red-800 dark:text-red-200">کل هزینه</h3>
                        <p className="text-2xl font-bold text-red-800 dark:text-red-200">
                            {totalExpense.toLocaleString()} افغانی
                        </p>
                    </div>

                    <div className={`p-4 rounded-lg ${netProfit >= 0
                        ? 'bg-blue-100 dark:bg-blue-900'
                        : 'bg-orange-100 dark:bg-orange-900'
                        }`}>
                        <h3 className={`text-lg font-semibold ${netProfit >= 0
                            ? 'text-blue-800 dark:text-blue-200'
                            : 'text-orange-800 dark:text-orange-200'
                            }`}>
                            سود/زیان خالص
                        </h3>
                        <p className={`text-2xl font-bold ${netProfit >= 0
                            ? 'text-blue-800 dark:text-blue-200'
                            : 'text-orange-800 dark:text-orange-200'
                            }`}>
                            {netProfit.toLocaleString()} افغانی
                        </p>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                    <h2 className="text-xl font-bold mb-4">تراکنش‌های اخیر</h2>
                    {showIncomeForm ? (
                        <IncomeForm
                            onSubmit={handleIncomeSubmit}
                            onCancel={() => setShowIncomeForm(false)}
                        />
                    ) : showExpenseForm ? (
                        <ExpenseForm
                            onSubmit={handleExpenseSubmit}
                            onCancel={() => setShowExpenseForm(false)}
                        />
                    ) : (
                        <Table columns={columns} data={financialData} />
                    )}
                </div>
            </div>
        </ProtectedRoute>
    )
}