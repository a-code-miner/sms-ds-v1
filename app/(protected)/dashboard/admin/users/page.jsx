// app/(protected)/dashboard/admin/users/page.jsx
// مثال: نمایش لیست کارمندان
'use client';
import { useState, useEffect } from 'react';
import { mockStaffApi } from '@/lib/mockApi';
import Table from '@/components/ui/Table';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

export default function StaffList() {
    const [staff, setStaff] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchStaff = async () => {
            try {
                setLoading(true);
                const response = await mockStaffApi.getAll();
                setStaff(response.data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchStaff();
    }, []);

    if (loading) return <LoadingSpinner size='lg' center />;
    if (error) return <div className="text-red-600">خطا: {error}</div>;

    const columns = [
        { header: 'نام', accessor: 'name' },
        { header: 'ایمیل', accessor: 'email' },
        { header: 'سمت', accessor: 'position' },
        { header: 'معاش', accessor: 'salary', cell: (row) => `${row.salary.toLocaleString()} افغانی` },
    ];

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">لیست کارمندان</h2>
            <Table columns={columns} data={staff} />
        </div>
    );
}