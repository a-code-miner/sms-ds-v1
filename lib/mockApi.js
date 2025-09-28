// شبیه‌سازی API برای سطوح شاگردان
export const mockStudentLevelsApi = {
    getAll: async () => {
        await delay(400);
        return { data: studentLevels.filter(level => !level.deleted_at) };
    },
    getById: async (id) => {
        await delay(200);
        const level = studentLevels.find(l => l.id === parseInt(id) && !l.deleted_at);
        if (!level) throw new Error('سطح شاگرد یافت نشد');
        return { data: level };
    },
    create: async (data) => {
        await delay(300);
        const newLevel = {
            id: studentLevels.length ? Math.max(...studentLevels.map(l => l.id)) + 1 : 1,
            ...data,
            created_at: new Date().toISOString().split('T')[0],
            updated_at: new Date().toISOString().split('T')[0],
            deleted_at: null
        };
        studentLevels.push(newLevel);
        return { data: newLevel };
    },
    update: async (id, data) => {
        await delay(300);
        const idx = studentLevels.findIndex(l => l.id === parseInt(id));
        if (idx === -1) throw new Error('سطح شاگرد یافت نشد');
        studentLevels[idx] = {
            ...studentLevels[idx],
            ...data,
            updated_at: new Date().toISOString().split('T')[0]
        };
        return { data: studentLevels[idx] };
    },
    delete: async (id) => {
        await delay(200);
        const idx = studentLevels.findIndex(l => l.id === parseInt(id));
        if (idx === -1) throw new Error('سطح شاگرد یافت نشد');
        studentLevels[idx].deleted_at = new Date().toISOString().split('T')[0];
        return { data: { message: 'سطح شاگرد با موفقیت حذف شد' } };
    }
};
// lib/mockApi.js
import {
    users,
    workers,
    students,
    incomes,
    expenses,
    reports,
    fees,
    studentLevels,
    salaries,
    categories
} from './mockData';

// تابع برای شبیه‌سازی تاخیر در پاسخ API
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// شبیه‌سازی API برای مدیریت کارمندان
export const mockStaffApi = {
    getAll: async () => {
        await delay(500);
        return { data: workers.filter(worker => !worker.deleted_at) };
    },

    getById: async (id) => {
        await delay(300);
        const worker = workers.find(w => w.id === parseInt(id) && !w.deleted_at);
        if (!worker) throw new Error('کارمند یافت نشد');
        return { data: worker };
    },

    create: async (data) => {
        await delay(400);
        const newWorker = {
            id: Math.max(...workers.map(w => w.id)) + 1,
            ...data,
            created_at: new Date().toISOString().split('T')[0],
            updated_at: new Date().toISOString().split('T')[0],
            deleted_at: null
        };
        workers.push(newWorker);
        return { data: newWorker };
    },

    update: async (id, data) => {
        await delay(400);
        const index = workers.findIndex(w => w.id === parseInt(id));
        if (index === -1) throw new Error('کارمند یافت نشد');

        workers[index] = {
            ...workers[index],
            ...data,
            updated_at: new Date().toISOString().split('T')[0]
        };

        return { data: workers[index] };
    },

    delete: async (id) => {
        await delay(300);
        const index = workers.findIndex(w => w.id === parseInt(id));
        if (index === -1) throw new Error('کارمند یافت نشد');

        workers[index].deleted_at = new Date().toISOString().split('T')[0];
        return { data: { message: 'کارمند با موفقیت حذف شد' } };
    }
};

// شبیه‌سازی API برای مدیریت شاگردان
export const mockStudentsApi = {
    getAll: async () => {
        await delay(500);
        return { data: students.filter(student => !student.deleted_at) };
    },

    getById: async (id) => {
        await delay(300);
        const student = students.find(s => s.id === parseInt(id) && !s.deleted_at);
        if (!student) throw new Error('شاگرد یافت نشد');
        return { data: student };
    },

    create: async (data) => {
        await delay(400);
        const newStudent = {
            id: Math.max(...students.map(s => s.id)) + 1,
            ...data,
            created_at: new Date().toISOString().split('T')[0],
            updated_at: new Date().toISOString().split('T')[0],
            deleted_at: null
        };
        students.push(newStudent);
        return { data: newStudent };
    },

    update: async (id, data) => {
        await delay(400);
        const index = students.findIndex(s => s.id === parseInt(id));
        if (index === -1) throw new Error('شاگرد یافت نشد');

        students[index] = {
            ...students[index],
            ...data,
            updated_at: new Date().toISOString().split('T')[0]
        };

        return { data: students[index] };
    },

    delete: async (id) => {
        await delay(300);
        const index = students.findIndex(s => s.id === parseInt(id));
        if (index === -1) throw new Error('شاگرد یافت نشد');

        students[index].deleted_at = new Date().toISOString().split('T')[0];
        return { data: { message: 'شاگرد با موفقیت حذف شد' } };
    }
};

// شبیه‌سازی API برای مدیریت مالی
export const mockFinanceApi = {
    // درآمدها
    getIncomes: async () => {
        await delay(500);
        return { data: incomes.filter(income => !income.deleted_at) };
    },

    getIncomeById: async (id) => {
        await delay(300);
        const income = incomes.find(i => i.id === parseInt(id) && !i.deleted_at);
        if (!income) throw new Error('درآمد یافت نشد');
        return { data: income };
    },

    createIncome: async (data) => {
        await delay(400);
        const newIncome = {
            id: Math.max(...incomes.map(i => i.id)) + 1,
            ...data,
            created_at: new Date().toISOString().split('T')[0],
            updated_at: new Date().toISOString().split('T')[0],
            deleted_at: null
        };
        incomes.push(newIncome);
        return { data: newIncome };
    },

    updateIncome: async (id, data) => {
        await delay(400);
        const index = incomes.findIndex(i => i.id === parseInt(id));
        if (index === -1) throw new Error('درآمد یافت نشد');

        incomes[index] = {
            ...incomes[index],
            ...data,
            updated_at: new Date().toISOString().split('T')[0]
        };

        return { data: incomes[index] };
    },

    // هزینه‌ها
    getExpenses: async () => {
        await delay(500);
        return { data: expenses.filter(expense => !expense.deleted_at) };
    },

    getExpenseById: async (id) => {
        await delay(300);
        const expense = expenses.find(e => e.id === parseInt(id) && !e.deleted_at);
        if (!expense) throw new Error('هزینه یافت نشد');
        return { data: expense };
    },

    createExpense: async (data) => {
        await delay(400);
        const newExpense = {
            id: Math.max(...expenses.map(e => e.id)) + 1,
            ...data,
            created_at: new Date().toISOString().split('T')[0],
            updated_at: new Date().toISOString().split('T')[0],
            deleted_at: null
        };
        expenses.push(newExpense);
        return { data: newExpense };
    },

    updateExpense: async (id, data) => {
        await delay(400);
        const index = expenses.findIndex(e => e.id === parseInt(id));
        if (index === -1) throw new Error('هزینه یافت نشد');

        expenses[index] = {
            ...expenses[index],
            ...data,
            updated_at: new Date().toISOString().split('T')[0]
        };

        return { data: expenses[index] };
    },

    deleteIncome: async (id) => {
        await delay(300);
        const index = incomes.findIndex(i => i.id === parseInt(id));
        if (index === -1) throw new Error('درآمد یافت نشد');
        incomes[index].deleted_at = new Date().toISOString().split('T')[0];
        return { data: { message: 'درآمد با موفقیت حذف شد' } };
    },

    deleteExpense: async (id) => {
        await delay(300);
        const index = expenses.findIndex(e => e.id === parseInt(id));
        if (index === -1) throw new Error('هزینه یافت نشد');
        expenses[index].deleted_at = new Date().toISOString().split('T')[0];
        return { data: { message: 'هزینه با موفقیت حذف شد' } };
    },

    // داده‌های ترکیبی مالی
    getAll: async () => {
        await delay(600);
        const allData = [
            ...incomes.filter(i => !i.deleted_at).map(i => ({ ...i, type: 'income' })),
            ...expenses.filter(e => !e.deleted_at).map(e => ({ ...e, type: 'expense' }))
        ].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

        return { data: allData };
    }
};

// شبیه‌سازی API برای گزارشات
export const mockReportsApi = {
    getAll: async () => {
        await delay(500);
        return { data: reports.filter(report => !report.deleted_at) };
    },

    getById: async (id) => {
        await delay(300);
        const report = reports.find(r => r.id === parseInt(id) && !r.deleted_at);
        if (!report) throw new Error('گزارش یافت نشد');
        return { data: report };
    },

    create: async (data) => {
        // منطق ساخت گزارش جدید
        return { data: { ...data, id: Date.now() } }
    },
};

// شبیه‌سازی API برای فیس‌ها
export const mockFeesApi = {
    getAll: async () => {
        await delay(500);
        const feesWithStudentInfo = fees.filter(fee => !fee.deleted_at).map(fee => {
            const student = students.find(s => s.id === fee.student_id);
            return {
                ...fee,
                student_name: student?.name || 'نامشخص'
            };
        });
        return { data: feesWithStudentInfo };
    },
    getById: async (id) => {
        await delay(200);
        const fee = fees.find(f => f.id === parseInt(id) && !f.deleted_at);
        if (!fee) throw new Error('فیس یافت نشد');
        return { data: fee };
    },
    create: async (data) => {
        await delay(300);
        const newFee = {
            id: fees.length ? Math.max(...fees.map(f => f.id)) + 1 : 1,
            ...data,
            created_at: new Date().toISOString().split('T')[0],
            updated_at: new Date().toISOString().split('T')[0],
            deleted_at: null
        };
        fees.push(newFee);
        return { data: newFee };
    },
    update: async (id, data) => {
        await delay(300);
        const idx = fees.findIndex(f => f.id === parseInt(id));
        if (idx === -1) throw new Error('فیس یافت نشد');
        fees[idx] = {
            ...fees[idx],
            ...data,
            updated_at: new Date().toISOString().split('T')[0]
        };
        return { data: fees[idx] };
    },
    delete: async (id) => {
        await delay(200);
        const idx = fees.findIndex(f => f.id === parseInt(id));
        if (idx === -1) throw new Error('فیس یافت نشد');
        fees[idx].deleted_at = new Date().toISOString().split('T')[0];
        return { data: { message: 'فیس با موفقیت حذف شد' } };
    }
};

// شبیه‌سازی API برای معاش‌ها
export const mockSalariesApi = {
    getAll: async () => {
        await delay(500);
        const salariesWithWorkerInfo = salaries.filter(salary => !salary.deleted_at).map(salary => {
            const worker = workers.find(w => w.id === salary.worker_id);
            return {
                ...salary,
                worker_name: worker?.name || 'نامشخص',
                worker_position: worker?.position || 'نامشخص'
            };
        });
        return { data: salariesWithWorkerInfo };
    },
    getById: async (id) => {
        await delay(200);
        const salary = salaries.find(s => s.id === parseInt(id) && !s.deleted_at);
        if (!salary) throw new Error('معاش یافت نشد');
        return { data: salary };
    },
    create: async (data) => {
        await delay(300);
        const newSalary = {
            id: salaries.length ? Math.max(...salaries.map(s => s.id)) + 1 : 1,
            ...data,
            created_at: new Date().toISOString().split('T')[0],
            updated_at: new Date().toISOString().split('T')[0],
            deleted_at: null
        };
        salaries.push(newSalary);
        return { data: newSalary };
    },
    update: async (id, data) => {
        await delay(300);
        const idx = salaries.findIndex(s => s.id === parseInt(id));
        if (idx === -1) throw new Error('معاش یافت نشد');
        salaries[idx] = {
            ...salaries[idx],
            ...data,
            updated_at: new Date().toISOString().split('T')[0]
        };
        return { data: salaries[idx] };
    },
    delete: async (id) => {
        await delay(200);
        const idx = salaries.findIndex(s => s.id === parseInt(id));
        if (idx === -1) throw new Error('معاش یافت نشد');
        salaries[idx].deleted_at = new Date().toISOString().split('T')[0];
        return { data: { message: 'معاش با موفقیت حذف شد' } };
    }
};

// (deleteIncome and deleteExpense moved inside mockFinanceApi)

// شبیه‌سازی API برای احراز هویت
export const mockAuthApi = {
    login: async (credentials) => {
        await delay(800);
        const user = users.find(u =>
            u.email === credentials.email && u.password === credentials.password && !u.deleted_at
        );

        if (!user) {
            throw new Error('ایمیل یا رمز عبور اشتباه است');
        }

        // ایجاد توکن فیک
        const token = `fake-jwt-token-${user.id}-${Date.now()}`;

        return {
            data: {
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    phone: user.phone,
                    role: user.role
                },
                token
            }
        };
    },

    logout: async () => {
        await delay(300);
        return { data: { message: 'خروج موفقیت‌آمیز بود' } };
    },

    getProfile: async () => {
        await delay(400);
        const token = localStorage.getItem('token');
        if (!token) throw new Error('توکن یافت نشد');
        // توکن فیک: fake-jwt-token-<userId>-<timestamp>
        const match = token.match(/^fake-jwt-token-(\d+)-/);
        if (!match) throw new Error('توکن نامعتبر است');
        const userId = parseInt(match[1]);
        const user = users.find(u => u.id === userId && !u.deleted_at);
        if (!user) throw new Error('کاربر یافت نشد');
        return {
            data: {
                id: user.id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role
            }
        };
    }
};