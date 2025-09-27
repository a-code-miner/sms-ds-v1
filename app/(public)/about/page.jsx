// app/(public)/about/page.js
export default function AboutPage() {
    return (
        <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                درباره سیستم مدیریت مکتب
            </h1>

            <div className="prose prose-lg dark:prose-invert">
                <p>
                    سیستم مدیریت مکتب یک پلتفرم جامع برای مدیریت تمامی جنبه‌های یک مکتب است.
                    این سیستم به مدیران، معلمان و کارکنان اجازه می‌دهد تا به راحتی اطلاعات مکتب را مدیریت کنند.
                </p>

                <h2>ویژگی‌های اصلی</h2>
                <ul>
                    <li>مدیریت کارمندان و معلمان</li>
                    <li>مدیریت دانش‌آموزان</li>
                    <li>سیستم مالی و حسابداری</li>
                    <li>گزارش‌گیری پیشرفته</li>
                    <li>پشتیبانی از چندین نقش کاربری</li>
                </ul>

                <h2>تماس با ما</h2>
                <p>
                    برای اطلاعات بیشتر می‌توانید با پشتیبانی سیستم تماس بگیرید.
                </p>
            </div>
        </div>
    )
}