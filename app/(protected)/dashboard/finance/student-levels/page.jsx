// app/(protected)/dashboard/finance/student-levels/page.jsx
'use client'
import { useState, useEffect } from 'react'
import { mockStudentLevelsApi } from '@/lib/mockApi'
import Table from '@/components/ui/Table'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import Button from '@/components/ui/Button'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import StudentLevelForm from '@/components/finance/StudentLevelForm'

export default function StudentLevelsPage() {
    const [levels, setLevels] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [editingLevel, setEditingLevel] = useState(null)
    const [showForm, setShowForm] = useState(false)

    useEffect(() => {
        const fetchLevels = async () => {
            try {
                setLoading(true)
                const res = await mockStudentLevelsApi.getAll()
                setLevels(res.data)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }
        fetchLevels()
    }, [])

    if (loading) return <LoadingSpinner />
    if (error) return <div className="text-red-600">خطا: {error}</div>

    const handleAdd = () => { setEditingLevel(null); setShowForm(true) }
    const handleEdit = (row) => { setEditingLevel(row); setShowForm(true) }

    const handleDelete = async (id) => {
        if (!confirm('آیا مطمئن هستید؟')) return;
        await mockStudentLevelsApi.delete(id);
        setLevels(levels.filter(l => l.id !== id));
    }

    const handleSubmit = async (data) => {
        if (editingLevel) {
            const res = await mockStudentLevelsApi.update(editingLevel.id, {
                name: data.reason,
                fee_amount: data.quantity
            });
            setLevels(levels.map(l => l.id === editingLevel.id ? res.data : l));
        } else {
            const res = await mockStudentLevelsApi.create({
                name: data.reason,
                fee_amount: data.quantity
            });
            setLevels([...levels, res.data]);
        }
        setShowForm(false);
    }

    const columns = [
        { header: 'صنف', accessor: 'name' },
        { header: 'فیس', accessor: 'fee_amount', cell: (row) => `${row.fee_amount.toLocaleString()} افغانی` },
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
                    <h1 className="text-2xl font-bold">مدیریت فیس صنف‌ها</h1>
                    <Button onClick={handleAdd}>افزودن صنف</Button>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                    {showForm ? (
                        <StudentLevelForm
                            initialData={editingLevel || {}}
                            onSubmit={handleSubmit}
                            onCancel={() => setShowForm(false)}
                        />
                    ) : (
                        <Table columns={columns} data={levels} />
                    )}
                </div>
            </div>
        </ProtectedRoute>
    )
}
