// components/layout/TabInterface.jsx
'use client'
import { useState, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import Button from '@/components/ui/Button'

const TabInterface = ({ tabs, ribbons, children }) => {
    const router = useRouter();
    const pathname = usePathname();

    const { logout, user } = useAuth();

    // helper: normalize path (remove trailing slash, remove dynamic segments like [id], ensure leading slash)
    const normalize = (p = '') => {
        if (!p) return '/';
        // ensure string
        let s = String(p);
        // remove query/hash
        s = s.split(/[?#]/)[0];
        // ensure leading slash
        if (!s.startsWith('/')) s = '/' + s;
        // remove trailing slash (but keep root '/')
        if (s.length > 1 && s.endsWith('/')) s = s.slice(0, -1);
        // remove dynamic segment patterns like [id] or :id
        s = s.replace(/\[.*?\]/g, '').replace(/:([a-zA-Z0-9_]+)/g, '');
        // collapse multiple slashes
        s = s.replace(/\/+/g, '/');
        // final cleanup: remove trailing slash again if produced
        if (s.length > 1 && s.endsWith('/')) s = s.slice(0, -1);
        return s || '/';
    };

    // check if `routeBase` is a parent/prefix of `route` respecting segment boundaries
    const routeMatches = (routeBase, route) => {
        if (!routeBase) return false;
        const base = normalize(routeBase);
        const r = normalize(route);

        // exact
        if (r === base) return true;
        // base is root
        if (base === '/') return true;
        // ensure base matches whole segment: r starts with base + '/'  OR r === base
        if (r.startsWith(base + '/')) return true;

        return false;
    };

    const getTabIndexByRoute = (route) => {
        if (!tabs || !route) return 0;
        const r = normalize(route);

        // 1. exact match (normalized)
        const exactIdx = tabs.findIndex(tab => normalize(tab.route) === r);
        if (exactIdx >= 0) return exactIdx;

        // 2. best prefix match (longest matching prefix)
        let bestIdx = -1;
        let bestLen = -1;
        for (let i = 0; i < tabs.length; i++) {
            const tabRoute = tabs[i]?.route;
            if (!tabRoute) continue;
            if (routeMatches(tabRoute, r)) {
                const len = normalize(tabRoute).length;
                if (len > bestLen) {
                    bestLen = len;
                    bestIdx = i;
                }
            }
        }
        if (bestIdx >= 0) return bestIdx;

        // 3. fallback: try to match by checking if tab.route is substring (looser)
        const looseIdx = tabs.findIndex(tab => tab.route && r.includes(normalize(tab.route) + '/'));
        return looseIdx >= 0 ? looseIdx : 0;
    };

    // وضعیت‌ها را بر اساس مسیر جاری مقداردهی اولیه می‌کنیم
    const [activeTab, setActiveTab] = useState(() => getTabIndexByRoute(pathname));
    const [activeRibbonRoute, setActiveRibbonRoute] = useState(pathname);

    // همگام‌سازی با تغییرات مسیر
    useEffect(() => {
        const newTabIndex = getTabIndexByRoute(pathname);
        // debug: اگر لازم بود میتوانی لاگ ها را بعدا پاک کنی
        // console.log('Pathname:', pathname, 'Tab Index:', newTabIndex);
        setActiveTab(newTabIndex >= 0 ? newTabIndex : 0);
        setActiveRibbonRoute(pathname);
    }, [pathname]);

    const handleTabClick = (idx, tab) => {
        if (tab.route) {
            router.push(tab.route);
        }
    };

    const handleRibbonClick = (item) => {
        if (item.onClick) item.onClick();
        if (item.route) {
            // push route (will update pathname and effect will set correct activeTab)
            router.push(item.route);
            // optimistic: set activeRibbonRoute immediately for UI feedback
            setActiveRibbonRoute(item.route);
        }
    };

    // تابع برای بررسی فعال بودن ریبون (با استفاده از همان منطق normalize/routeMatches)
    const isRibbonActive = (ribbonItem) => {
        if (!ribbonItem || !ribbonItem.route) return false;
        return routeMatches(ribbonItem.route, activeRibbonRoute);
    };

    return (
        <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-950">
            {/* Tab Bar */}
            <div className="flex border-b-2 border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-x-auto items-center relative shadow-xs">
                <div className="flex">
                    {tabs.map((tab, idx) => {
                        const isActive = activeTab === idx;
                        return (
                            <button
                                key={`${tab.id || 'tab'}-${idx}`}
                                className={`relative flex items-center gap-3 px-8 py-4 text-sm font-medium transition-all duration-200 focus:outline-none group ${isActive
                                    ? 'text-blue-700 dark:text-blue-400 bg-white dark:bg-gray-900'
                                    : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:text-blue-400 dark:hover:bg-gray-800/50'
                                    }`}
                                onClick={() => handleTabClick(idx, tab)}
                            >
                                {tab.icon && <span className="text-lg opacity-80 group-hover:opacity-100">{tab.icon}</span>}
                                <span className="whitespace-nowrap">{tab.name}</span>
                                {isActive && (
                                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-500 rounded-t-full" />
                                )}
                            </button>
                        );
                    })}
                </div>

                <div className="flex-1" />

                {/* User Section */}
                <div className="flex items-center gap-4 px-6 py-2 border-r border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-3">
                        <div className="hidden md:flex flex-col items-end">
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{user?.name}</span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">مدیر سیستم</span>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                            <span className="text-sm font-semibold text-blue-700 dark:text-blue-400">
                                {user?.name?.charAt(0) || 'U'}
                            </span>
                        </div>
                    </div>

                    <Button variant="ghost" size="sm" onClick={logout} className="!text-red-600 hover:!bg-red-50 dark:hover:!bg-red-950 !p-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H7a2 2 0 01-2-2V7a2 2 0 012-2h4a2 2 0 012 2v1" />
                        </svg>
                    </Button>
                </div>
            </div>

            {/* Ribbon */}
            {/* <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 shadow-sm">
                <div className="flex gap-1 flex-wrap items-center">
                    {ribbons && ribbons[activeTab] && ribbons[activeTab].map((item, idx) => {
                        const isActive = isRibbonActive(item);
                        return (
                            <div
                                key={idx}
                                onClick={() => handleRibbonClick(item)}
                                className={`group relative flex flex-col items-center gap-1 px-4 py-4 hover:bg-gray-100 dark:hover:bg-gray-800/50 cursor-pointer transition-all duration-200 min-w-[80px] max-w-[120px] ${
                                    isActive ? 'bg-blue-50 dark:bg-blue-950/30' : ''
                                }`}
                            >
                                {item.icon && (
                                    <div className={`flex items-center justify-center w-8 h-8 transition-colors duration-200 ${
                                        isActive 
                                            ? 'text-blue-600 dark:text-blue-400' 
                                            : 'text-gray-600 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400'
                                    }`}>
                                        <span className="text-xl">{item.icon}</span>
                                    </div>
                                )}
                                <span className={`text-xs font-medium text-center leading-tight transition-colors duration-200 ${
                                    isActive
                                        ? 'text-blue-700 dark:text-blue-400'
                                        : 'text-gray-700 dark:text-gray-300 group-hover:text-blue-700 dark:group-hover:text-blue-400'
                                }`}>
                                    {item.label}
                                </span>
                            </div>
                        );
                    })} */}

            {/* Separator lines between ribbon groups */}
            {/* {ribbons && ribbons[activeTab] && ribbons[activeTab].length > 0 && (
                        <div className="h-12 w-px bg-gray-200 dark:bg-gray-700 mx-2" />
                    )}
                </div>
            </div> */}

            {/* Content Area */}
            <div className="flex-1 overflow-auto bg-white dark:bg-gray-900">
                <div className="p-6 flex justify-center">
                    <div className="w-full max-w-7xl">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TabInterface;
