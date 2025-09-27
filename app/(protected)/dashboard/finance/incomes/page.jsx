// app/(protected)/dashboard/finance/incomes/page.jsx
'use client'
import { useState, useEffect } from 'react'
import { mockFinanceApi } from '@/lib/mockApi'
import Table from '@/components/ui/Table'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import Button from '@/components/ui/Button'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import IncomeForm from '@/components/finance/IncomeForm'

export default function IncomesPage() {
    const [incomes, setIncomes] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [editingIncome, setEditingIncome] = useState(null)
    const [showForm, setShowForm] = useState(false)

    useEffect(() => {
        const fetchIncomes = async () => {
            try {
                setLoading(true)
                const response = await mockFinanceApi.getIncomes()
                setIncomes(response.data)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchIncomes()
    }, [])

    if (loading) return <LoadingSpinner />
    if (error) return <div className="text-red-600">خطا: {error}</div>

    const handleAdd = () => { setEditingIncome(null); setShowForm(true) }
    const handleEdit = (row) => { setEditingIncome(row); setShowForm(true) }
    const handleDelete = async (id) => {
        if (!confirm('آیا مطمئن هستید؟')) return
        await mockFinanceApi.deleteIncome(id)
        setIncomes(incomes.filter(i => i.id !== id))
    }

    const handleSubmit = async (data) => {
        if (editingIncome) {
            const res = await mockFinanceApi.updateIncome(editingIncome.id, data)
            setIncomes(incomes.map(i => i.id === editingIncome.id ? res.data : i))
        } else {
            const res = await mockFinanceApi.createIncome(data)
            setIncomes([...incomes, res.data])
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
                    <h1 className="text-2xl font-bold">مدیریت درآمدها</h1>
                    <Button onClick={handleAdd}>افزودن درآمد جدید</Button>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                    {showForm ? (
                        <IncomeForm
                            initialData={editingIncome || {}}
                            onSubmit={handleSubmit}
                            onCancel={() => setShowForm(false)}
                        />
                    ) : (
                        <Table columns={columns} data={incomes} />
                    )}
                </div>
            </div>
        </ProtectedRoute>
    )
}