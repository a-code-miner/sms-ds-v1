'use client'
import { useState, useEffect } from 'react'
import { mockFinanceApi } from '@/lib/mockApi'
import Table from '@/components/ui/Table'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import Button from '@/components/ui/Button'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import ExpenseForm from '@/components/finance/ExpenseForm'

export default function ExpensesPage() {
    const [expenses, setExpenses] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [editingExpense, setEditingExpense] = useState(null)
    const [showForm, setShowForm] = useState(false)

    useEffect(() => {
        const fetchExpenses = async () => {
            try {
                setLoading(true)
                const response = await mockFinanceApi.getExpenses()
                setExpenses(response.data)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }
        fetchExpenses()
    }, [])

    if (loading) return <LoadingSpinner />
    if (error) return <div className="text-red-600">خطا: {error}</div>

    // ✅ افزودن
    const handleAdd = () => {
        setEditingExpense(null)
        setShowForm(true)
    }

    // ✅ ویرایش
    const handleEdit = (row) => {
        setEditingExpense(row)
        setShowForm(true)
    }

    // ✅ حذف
    const handleDelete = async (id) => {
        if (!confirm('آیا مطمئن هستید؟')) return
        await mockFinanceApi.deleteExpense(id)
        setExpenses(expenses.filter(e => e.id !== id))
    }

    // ✅ ذخیره فرم
    const handleSubmit = async (data) => {
        if (editingExpense) {
            const res = await mockFinanceApi.updateExpense(editingExpense.id, data)
            setExpenses(expenses.map(e => e.id === editingExpense.id ? res.data : e))
        } else {
            const res = await mockFinanceApi.createExpense(data)
            setExpenses([...expenses, res.data])
        }
        setShowForm(false)
    }

    const columns = [
        { header: 'مبلغ', accessor: 'quantity', cell: (row) => `${row.quantity.toLocaleString()} افغانی` },
        { header: 'دلیل', accessor: 'reason' },
        { header: 'تاریخ', accessor: 'created_at' },
        {
            header: 'عملیات', accessor: 'id', cell: (row) => (
                <div className="flex space-x-2 space-x-reverse">
                    <Button size="sm" variant="outline" onClick={() => handleEdit(row)}>ویرایش</Button>
                    <Button size="sm" variant="danger" onClick={() => handleDelete(row.id)}>حذف</Button>
                </div>
            )
        },
    ]

    return (
        <ProtectedRoute requiredRole="finance_manager">
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">مدیریت هزینه‌ها</h1>
                    <Button onClick={handleAdd}>افزودن هزینه جدید</Button>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                    {showForm ? (
                        <ExpenseForm
                            initialData={editingExpense || {}}
                            onSubmit={handleSubmit}
                            onCancel={() => setShowForm(false)}
                        />
                    ) : (
                        <Table columns={columns} data={expenses} />
                    )}
                </div>
            </div>
        </ProtectedRoute>
    )
}
