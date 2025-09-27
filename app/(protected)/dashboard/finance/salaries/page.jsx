// app/(protected)/dashboard/finance/salaries/page.jsx
'use client'
import { useState, useEffect } from 'react'
import { mockSalariesApi } from '@/lib/mockApi'
import Table from '@/components/ui/Table'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

import Button from '@/components/ui/Button'
import SalaryForm from '@/components/finance/SalaryForm'
import ProtectedRoute from '@/components/auth/ProtectedRoute'

export default function SalariesPage() {
    const [salaries, setSalaries] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [editingSalary, setEditingSalary] = useState(null)
    const [showForm, setShowForm] = useState(false)

    useEffect(() => {
        const fetchSalaries = async () => {
            try {
                setLoading(true)
                const res = await mockSalariesApi.getAll()
                setSalaries(res.data)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }
        fetchSalaries()
    }, [])

    if (loading) return <LoadingSpinner />
    if (error) return <div className="text-red-600">خطا: {error}</div>

    const handleAdd = () => { setEditingSalary(null); setShowForm(true) }
    const handleEdit = (row) => { setEditingSalary(row); setShowForm(true) }
    const handleDelete = async (id) => {
        if (!confirm('آیا مطمئن هستید؟')) return;
        await mockSalariesApi.delete(id);
        setSalaries(salaries.filter(s => s.id !== id));
    }
    const handleSubmit = async (data) => {
        if (editingSalary) {
            const res = await mockSalariesApi.update(editingSalary.id, data);
            setSalaries(salaries.map(s => s.id === editingSalary.id ? res.data : s));
        } else {
            const res = await mockSalariesApi.create(data);
            setSalaries([...salaries, res.data]);
        }
        setShowForm(false);
    }

    const columns = [
        { header: 'کارمند', accessor: 'worker_name' },
        { header: 'سمت', accessor: 'worker_position' },
        { header: 'مبلغ', accessor: 'quantity', cell: (row) => `${row.quantity.toLocaleString()} افغانی` },
        { header: 'ماه', accessor: 'month' },
        { header: 'تاریخ پرداخت', accessor: 'paid_at' },
        {
            header: 'عملیات', accessor: 'id', cell: (row) => (
                <div className="flex gap-2">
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
                    <h1 className="text-2xl font-bold">مدیریت معاش کارمندان</h1>
                    <Button onClick={handleAdd}>افزودن معاش</Button>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                    {showForm ? (
                        <SalaryForm
                            initialData={editingSalary || {}}
                            onSubmit={handleSubmit}
                            onCancel={() => setShowForm(false)}
                        />
                    ) : (
                        <Table columns={columns} data={salaries} />
                    )}
                </div>
            </div>
        </ProtectedRoute>
    )
}
