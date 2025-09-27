// lib/mockData.js

// نقش‌های کاربری
export const roles = [
    { id: 1, name: 'admin', label: 'مدیر سیستم' },
    { id: 2, name: 'finance_manager', label: 'مدیر مالی' },
    { id: 3, name: 'teacher', label: 'معلم' },
    { id: 4, name: 'student', label: 'شاگرد' },
];

// دسترسی‌ها
export const permissions = [
    { id: 1, name: 'view_dashboard', label: 'مشاهده داشبورد' },
    { id: 2, name: 'manage_staff', label: 'مدیریت کارمندان' },
    { id: 3, name: 'manage_students', label: 'مدیریت شاگردان' },
    { id: 4, name: 'manage_finance', label: 'مدیریت مالی' },
    { id: 5, name: 'view_reports', label: 'مشاهده گزارشات' },
    { id: 6, name: 'manage_users', label: 'مدیریت کاربران' },
];

// نقش-دسترسی
export const permission_role = [
    { id: 1, role_id: 1, permission_id: 1 }, // admin - view_dashboard
    { id: 2, role_id: 1, permission_id: 2 }, // admin - manage_staff
    { id: 3, role_id: 1, permission_id: 3 }, // admin - manage_students
    { id: 4, role_id: 1, permission_id: 4 }, // admin - manage_finance
    { id: 5, role_id: 1, permission_id: 5 }, // admin - view_reports
    { id: 6, role_id: 1, permission_id: 6 }, // admin - manage_users

    { id: 7, role_id: 2, permission_id: 1 }, // finance_manager - view_dashboard
    { id: 8, role_id: 2, permission_id: 4 }, // finance_manager - manage_finance
    { id: 9, role_id: 2, permission_id: 5 }, // finance_manager - view_reports

    { id: 10, role_id: 3, permission_id: 1 }, // teacher - view_dashboard
    { id: 11, role_id: 3, permission_id: 3 }, // teacher - manage_students
    { id: 12, role_id: 3, permission_id: 5 }, // teacher - view_reports

    { id: 13, role_id: 4, permission_id: 1 }, // student - view_dashboard
];

// کاربران
export const users = [
    {
        id: 1,
        name: 'مدیر سیستم',
        email: 'admin@school.com',
        password: 'password123',
        phone: '09123456789',
        role: 'admin',
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
        deleted_at: null
    },
    {
        id: 2,
        name: 'مدیر مالی',
        email: 'finance@school.com',
        password: 'password123',
        phone: '09123456780',
        role: 'finance_manager',
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
        deleted_at: null
    },
    {
        id: 3,
        name: 'معلم نمونه',
        email: 'teacher@school.com',
        password: 'password123',
        phone: '09123456781',
        role: 'teacher',
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
        deleted_at: null
    },
    {
        id: 4,
        name: 'شاگرد نمونه',
        email: 'student@school.com',
        password: 'password123',
        phone: '09123456782',
        role: 'student',
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
        deleted_at: null
    }
];

// دسته‌بندی‌ها
export const categories = [
    { id: 1, name: 'معاش و دستمزد', created_at: '2024-01-01', updated_at: '2024-01-01', deleted_at: null },
    { id: 2, name: 'هزینه‌های آموزشی', created_at: '2024-01-01', updated_at: '2024-01-01', deleted_at: null },
    { id: 3, name: 'هزینه‌های اداری', created_at: '2024-01-01', updated_at: '2024-01-01', deleted_at: null },
    { id: 4, name: 'درآمد شهریه', created_at: '2024-01-01', updated_at: '2024-01-01', deleted_at: null },
    { id: 5, name: 'درآمد خدمات آموزشی', created_at: '2024-01-01', updated_at: '2024-01-01', deleted_at: null },
];

// کارمندان
export const workers = [
    {
        id: 1,
        name: 'علی محمدی',
        email: 'ali@school.com',
        phone: '09123456783',
        position: 'معلم ریاضی',
        salary: 5000000,
        category_id: 1,
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
        deleted_at: null
    },
    {
        id: 2,
        name: 'فاطمه احمدی',
        email: 'fatemeh@school.com',
        phone: '09123456784',
        position: 'معلم دری',
        salary: 4800000,
        category_id: 1,
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
        deleted_at: null
    },
    {
        id: 3,
        name: 'محمد رضایی',
        email: 'mohammad@school.com',
        phone: '09123456785',
        position: 'منشی',
        salary: 3000000,
        category_id: 3,
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
        deleted_at: null
    }
];

// شاگردان
export const students = [
    {
        id: 1,
        name: 'سارا حسینی',
        parent_name: 'محمد حسینی',
        phone: '09123456786',
        level: 'صنف دهم',
        fee_amount: 2000000,
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
        deleted_at: null
    },
    {
        id: 2,
        name: 'امیر عباسی',
        parent_name: 'رضا عباسی',
        phone: '09123456787',
        level: 'صنف یازدهم',
        fee_amount: 2200000,
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
        deleted_at: null
    },
    {
        id: 3,
        name: 'نازنین کریمی',
        parent_name: 'حسین کریمی',
        phone: '09123456788',
        level: 'صنف دوازدهم',
        fee_amount: 2500000,
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
        deleted_at: null
    }
];

// سطوح دانش‌آموزی
export const studentLevels = [
    { id: 1, name: 'صنف دهم', fee_amount: 2000000, created_at: '2024-01-01', updated_at: '2024-01-01', deleted_at: null },
    { id: 2, name: 'صنف یازدهم', fee_amount: 2200000, created_at: '2024-01-01', updated_at: '2024-01-01', deleted_at: null },
    { id: 3, name: 'صنف دوازدهم', fee_amount: 2500000, created_at: '2024-01-01', updated_at: '2024-01-01', deleted_at: null },
];

// درآمدها
export const incomes = [
    {
        id: 1,
        quantity: 6000000,
        reason: 'شهریه سه ماهه',
        category_id: 4,
        created_at: '2024-01-15',
        updated_at: '2024-01-15',
        deleted_at: null
    },
    {
        id: 2,
        quantity: 1500000,
        reason: 'فروش کتاب',
        category_id: 5,
        created_at: '2024-01-20',
        updated_at: '2024-01-20',
        deleted_at: null
    },
    {
        id: 3,
        quantity: 8000000,
        reason: 'شهریه ترم جدید',
        category_id: 4,
        created_at: '2024-02-01',
        updated_at: '2024-02-01',
        deleted_at: null
    }
];

// هزینه‌ها
export const expenses = [
    {
        id: 1,
        quantity: 12800000,
        reason: 'معاش کارمندان',
        category_id: 1,
        created_at: '2024-01-30',
        updated_at: '2024-01-30',
        deleted_at: null
    },
    {
        id: 2,
        quantity: 2000000,
        reason: 'خرید کتاب‌های درسی',
        category_id: 2,
        created_at: '2024-01-25',
        updated_at: '2024-01-25',
        deleted_at: null
    },
    {
        id: 3,
        quantity: 500000,
        reason: 'هزینه‌های اداری',
        category_id: 3,
        created_at: '2024-01-28',
        updated_at: '2024-01-28',
        deleted_at: null
    }
];

// معاش‌ها
export const salaries = [
    {
        id: 1,
        quantity: 5000000,
        worker_id: 1,
        month: '1402/10',
        paid_at: '2024-01-01',
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
        deleted_at: null
    },
    {
        id: 2,
        quantity: 4800000,
        worker_id: 2,
        month: '1402/10',
        paid_at: '2024-01-01',
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
        deleted_at: null
    },
    {
        id: 3,
        quantity: 3000000,
        worker_id: 3,
        month: '1402/10',
        paid_at: '2024-01-01',
        created_at: '2024-01-01',
        updated_at: '2024-01-01',
        deleted_at: null
    }
];

// فیس شاگردان
export const fees = [
    {
        id: 1,
        quantity: 2000000,
        student_id: 1,
        month: '1402/10',
        paid_at: '2024-01-05',
        created_at: '2024-01-05',
        updated_at: '2024-01-05',
        deleted_at: null
    },
    {
        id: 2,
        quantity: 2200000,
        student_id: 2,
        month: '1402/10',
        paid_at: '2024-01-06',
        created_at: '2024-01-06',
        updated_at: '2024-01-06',
        deleted_at: null
    },
    {
        id: 3,
        quantity: 2500000,
        student_id: 3,
        month: '1402/10',
        paid_at: '2024-01-07',
        created_at: '2024-01-07',
        updated_at: '2024-01-07',
        deleted_at: null
    }
];

// گزارشات
export const reports = [
    {
        id: 1,
        body: 'گزارش مالی ماهانه دی 1402 - مجموع درآمد: 15,500,000 افغانی - مجموع هزینه: 15,300,000 افغانی - سود خالص: 200,000 افغانی',
        type: 'financial',
        created_at: '2024-01-31',
        updated_at: '2024-01-31',
        deleted_at: null
    },
    {
        id: 2,
        body: 'گزارش عملکرد کارمندان - همه کارمندان عملکرد مناسبی داشته‌اند',
        type: 'performance',
        created_at: '2024-01-31',
        updated_at: '2024-01-31',
        deleted_at: null
    },
    {
        id: 3,
        body: 'گزارش وضعیت شاگردان - میانگین نمرات: 17.5 - تعداد شاگردان: 3',
        type: 'students',
        created_at: '2024-01-31',
        updated_at: '2024-01-31',
        deleted_at: null
    }
];

// نرخ‌ها
export const rates = [
    { id: 1, name: 'نرخ دلار', value: 50000, created_at: '2024-01-01', updated_at: '2024-01-01', deleted_at: null },
    { id: 2, name: 'نرخ یورو', value: 55000, created_at: '2024-01-01', updated_at: '2024-01-01', deleted_at: null },
    { id: 3, name: 'نرخ طلا', value: 2500000, created_at: '2024-01-01', updated_at: '2024-01-01', deleted_at: null },
];