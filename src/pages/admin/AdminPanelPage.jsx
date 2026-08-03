import { Link } from 'react-router-dom'
import { useAuth } from '../../auth/AuthProvider'

const sections = [
  ['can_review_signals', '/admin/signals/pending', 'بررسی سیگنال‌ها', 'بازبینی و تعیین وضعیت سیگنال‌های ارسالی', '↗'],
  ['can_teach_academy', '/admin/academy', 'مدیریت آکادمی', 'دوره‌ها، جلسات و مسیرهای آموزشی', '◇'],
  ['can_manage_content', '/admin/articles', 'مدیریت مقالات', 'اخبار، تحلیل‌ها و دسته‌بندی مقالات', '▤'],
  ['can_manage_content', '/admin/videos', 'مدیریت ویدئوها', 'ویدئو، فایل، تصویر و دسته‌بندی‌ها', '▶'],
  ['can_manage_content', '/admin/live', 'مدیریت پخش زنده', 'رویدادها و نشست‌های آنلاین', '◉'],
  ['can_manage_content', '/admin/brokers', 'مدیریت بروکرها', 'اطلاعات ارائه‌دهندگان خدمات', '▣'],
  ['can_manage_content', '/admin/chat', 'مدیریت گفت‌وگوها', 'اتاق‌ها و ارتباطات کاربران', '◌'],
  ['can_manage_content', '/admin/notifications', 'مدیریت اعلان‌ها', 'ایجاد، ویرایش و حذف اعلان‌ها', '♢'],
  ['can_manage_users', '/admin/upgrade-requests', 'درخواست‌های ارتقا', 'بررسی درخواست‌های سطح و سرویس', '↑'],
  ['can_manage_users', '/admin/users', 'مدیریت کاربران', 'پرونده، وضعیت و دسترسی کاربران', '♙'],
  ['can_manage_roles', '/admin/roles', 'نقش‌های سفارشی', 'تعریف نقش و مجوزهای سازمانی', '⌘'],
  ['can_manage_users', '/admin/badges', 'مدیریت نشان‌ها', 'ساخت و اعطای دستاوردها', '◆'],
]

export default function AdminPanelPage() {
  const { can } = useAuth()
  const visible = sections.filter(([capability]) => can(capability))
  return <div className="page admin-hub" dir="rtl">
    <header className="page-title"><div><p className="eyebrow">MANAGEMENT CENTER</p><h1>پنل مدیریت</h1><p className="muted">ابزارهای مدیریتی متناسب با نقش و دسترسی حساب شما</p></div></header>
    <section className="admin-hub-grid">{visible.map(([, path, title, description, icon]) => <Link to={path} key={path}><span>{icon}</span><div><h2>{title}</h2><p>{description}</p></div><b>←</b></Link>)}</section>
    {!visible.length && <div className="empty-state">دسترسی مدیریتی برای این حساب فعال نیست.</div>}
  </div>
}
