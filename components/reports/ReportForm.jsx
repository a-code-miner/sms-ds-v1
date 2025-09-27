// components/reports/ReportForm.jsx
'use client'
import { useState } from 'react'
import Button from '@/components/ui/Button'

export default function ReportForm({ initialData = {}, onSubmit, onCancel }) {
    const [title, setTitle] = useState(initialData.title || '')
    const [summary, setSummary] = useState(initialData.summary || '')
    const [body, setBody] = useState(initialData.body || '')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!title || !summary || !body) return alert('تمام فیلدها الزامی است')
        onSubmit({ title, summary, body })
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm mb-1">عنوان گزارش</label>
                <input
                    type="text"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    className="w-full border rounded px-3 py-2"
                />
            </div>
            <div>
                <label className="block text-sm mb-1">خلاصه</label>
                <input
                    type="text"
                    value={summary}
                    onChange={e => setSummary(e.target.value)}
                    className="w-full border rounded px-3 py-2"
                />
            </div>
            <div>
                <label className="block text-sm mb-1">متن گزارش</label>
                <textarea
                    value={body}
                    onChange={e => setBody(e.target.value)}
                    className="w-full border rounded px-3 py-2 min-h-[100px]"
                />
            </div>
            <div className="flex justify-end gap-2">
                <Button type="button" variant="secondary" onClick={onCancel}>انصراف</Button>
                <Button type="submit">{initialData.id ? 'ویرایش' : 'ثبت'} گزارش</Button>
            </div>
        </form>
    )
}
