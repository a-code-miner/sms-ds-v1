// lib/permissions.js
// Define permissions based on roles
const permissions = {
    admin: ['view_dashboard', 'manage_staff', 'manage_students', 'manage_finance', 'view_reports'],
    employee: ['view_dashboard', 'manage_students', 'view_reports'],
    customer: ['view_dashboard'],
}

export const hasPermission = (user, permission) => {
    if (!user || !user.role) return false
    return permissions[user.role]?.includes(permission) || false
}

export const hasRole = (user, role) => {
    return user?.role === role
}