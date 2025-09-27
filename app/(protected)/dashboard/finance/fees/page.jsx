// app/(protected)/dashboard/finance/fees/page.jsx
'use client'
import { useState, useEffect } from 'react'
import { mockFeesApi } from '@/lib/mockApi'
import Table from '@/components/ui/Table'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

import Button from '@/components/ui/Button'
import FeeForm from '@/components/finance/FeeForm'
import ProtectedRoute from '@/components/auth/ProtectedRoute'

export default function FeesPage() {
    const [fees, setFees] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [editingFee, setEditingFee] = useState(null)
    const [showForm, setShowForm] = useState(false)

    useEffect(() => {
        const fetchFees = async () => {
            try {
                setLoading(true)
                const res = await mockFeesApi.getAll()
                setFees(res.data)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }
        fetchFees()
    }, [])

    if (loading) return <LoadingSpinner />
    if (error) return <div className="text-red-600">خطا: {error}</div>

    const handleAdd = () => { setEditingFee(null); setShowForm(true) }
    const handleEdit = (row) => { setEditingFee(row); setShowForm(true) }
    const handleDelete = async (id) => {
        if (!confirm('آیا مطمئن هستید؟')) return;
        await mockFeesApi.delete(id);
        setFees(fees.filter(f => f.id !== id));
    }
    const handleSubmit = async (data) => {
        if (editingFee) {
            const res = await mockFeesApi.update(editingFee.id, data);
            setFees(fees.map(f => f.id === editingFee.id ? res.data : f));
        } else {
            const res = await mockFeesApi.create(data);
            setFees([...fees, res.data]);
        }
        setShowForm(false);
    }

    const columns = [
        { header: 'شاگرد', accessor: 'student_name' },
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
                    <h1 className="text-2xl font-bold">مدیریت فیس شاگردان</h1>
                    <Button onClick={handleAdd}>افزودن فیس</Button>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                    {showForm ? (
                        <FeeForm
                            initialData={editingFee || {}}
                            onSubmit={handleSubmit}
                            onCancel={() => setShowForm(false)}
                        />
                    ) : (
                        <Table columns={columns} data={fees} />
                    )}
                </div>
            </div>
        </ProtectedRoute>
    )
}
