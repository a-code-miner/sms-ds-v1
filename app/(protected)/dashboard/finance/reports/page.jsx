// app/(protected)/dashboard/finance/reports/page.jsx
'use client'
import { useState, useEffect } from 'react'
import { mockReportsApi } from '@/lib/mockApi'
import Table from '@/components/ui/Table'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import Button from '@/components/ui/Button'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import ReportForm from '@/components/reports/ReportForm'

export default function ReportsPage() {
    const [reports, setReports] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [editingReport, setEditingReport] = useState(null)
    const [showForm, setShowForm] = useState(false)

    useEffect(() => {
        const fetchReports = async () => {
            try {
                setLoading(true)
                const res = await mockReportsApi.getAll()
                setReports(res.data)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }
        fetchReports()
    }, [])

    if (loading) return <LoadingSpinner />
    if (error) return <div className="text-red-600">خطا: {error}</div>

    const handleAdd = () => { setEditingReport(null); setShowForm(true) }
    const handleEdit = (row) => { setEditingReport(row); setShowForm(true) }
    const handleDelete = async (id) => {
        if (!confirm('آیا مطمئن هستید؟')) return
        await mockReportsApi.delete(id)
        setReports(reports.filter(r => r.id !== id))
    }
    const handleSubmit = async (data) => {
        if (editingReport) {
            const res = await mockReportsApi.update(editingReport.id, data)
            setReports(reports.map(r => r.id === editingReport.id ? res.data : r))
        } else {
            const res = await mockReportsApi.create(data)
            setReports([...reports, res.data])
        }
        setShowForm(false)
    }

    const columns = [
        { header: 'عنوان', accessor: 'title' },
        { header: 'خلاصه', accessor: 'summary' },
        { header: 'تاریخ ارسال', accessor: 'send_at' },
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
                    <h1 className="text-2xl font-bold">مدیریت گزارشات مالی</h1>
                    <Button onClick={handleAdd}>افزودن گزارش</Button>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                    {showForm ? (
                        <ReportForm
                            initialData={editingReport || {}}
                            onSubmit={handleSubmit}
                            onCancel={() => setShowForm(false)}
                        />
                    ) : (
                        <Table columns={columns} data={reports} />
                    )}
                </div>
            </div>
        </ProtectedRoute>
    )
}
