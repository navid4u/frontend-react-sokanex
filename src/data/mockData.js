export const roles = {
  SUPER_ADMIN: { label: 'سوپر ادمین', subtitle: 'دسترسی کامل به پلتفرم', tone: 'purple' },
  ADMIN: { label: 'مدیر محتوا', subtitle: 'مدیریت محتوا و کاربران', tone: 'blue' },
  TRADER: { label: 'تریدر', subtitle: 'تحلیلگر بازار', tone: 'orange' },
  EMPLOYEE: { label: 'کارمند', subtitle: 'پشتیبانی و مدیریت چت', tone: 'green' },
  USER: { label: 'کاربر', subtitle: 'عضو سوکانکس', tone: 'slate' },
}

export const navigation = [
  ['dashboard', 'داشبورد', '▦', ['SUPER_ADMIN', 'ADMIN', 'TRADER', 'EMPLOYEE', 'USER']],
  ['signals', 'سیگنال‌ها', '↗', ['SUPER_ADMIN', 'ADMIN', 'TRADER', 'USER']],
  ['articles', 'مقالات', '▤', ['SUPER_ADMIN', 'ADMIN', 'USER']],
  ['videos', 'ویدئوها', '▷', ['SUPER_ADMIN', 'ADMIN', 'USER']],
  ['wallet', 'کیف پول', '◒', ['SUPER_ADMIN', 'USER']],
  ['chat', 'گفتگوها', '◌', ['SUPER_ADMIN', 'EMPLOYEE', 'USER']],
  ['live', 'لایوها', '◉', ['SUPER_ADMIN', 'ADMIN', 'USER']],
  ['brokers', 'بروکرها', '◇', ['SUPER_ADMIN', 'ADMIN', 'USER']],
  ['users', 'مدیریت کاربران', '♙', ['SUPER_ADMIN', 'ADMIN']],
  ['review', 'تایید سیگنال‌ها', '✓', ['SUPER_ADMIN', 'ADMIN']],
  ['reports', 'گزارش‌ها', '▥', ['SUPER_ADMIN']],
  ['settings', 'تنظیمات', '⚙', ['SUPER_ADMIN']],
]

export const initialSignals = [
  { id: 1, symbol: 'BTC/USDT', title: 'بیت‌کوین در محدوده حمایتی', type: 'خرید', price: '67,240', status: 'منتشر شده', color: 'success', time: '۲ ساعت پیش' },
  { id: 2, symbol: 'ETH/USDT', title: 'شکست مقاومت اتریوم', type: 'خرید', price: '3,640', status: 'منتشر شده', color: 'success', time: '۵ ساعت پیش' },
  { id: 3, symbol: 'SOL/USDT', title: 'بررسی واکنش به مقاومت', type: 'فروش', price: '154.80', status: 'در انتظار تایید', color: 'warning', time: 'دیروز' },
]

export const users = [
  ['امیر رضایی', 'amir.rezaei', 'amir@example.com', 'TRADER', true, '۲۵ تیر ۱۴۰۵'],
  ['سارا محمدی', 'sara.m', 'sara@example.com', 'USER', true, '۲۴ تیر ۱۴۰۵'],
  ['مهدی کریمی', 'mehdi.k', 'mehdi@example.com', 'EMPLOYEE', true, '۲۲ تیر ۱۴۰۵'],
  ['ندا احمدی', 'n.ahmadi', 'neda@example.com', 'USER', false, '۲۰ تیر ۱۴۰۵'],
]

export const initialArticles = [
  { id: 1, title: 'چطور یک استراتژی معاملاتی بسازیم؟', category: 'آموزش', duration: '۸ دقیقه', status: 'منتشر شده', author: 'سارا محمدی' },
  { id: 2, title: 'مدیریت سرمایه؛ مهم‌تر از نقطه ورود', category: 'مدیریت ریسک', duration: '۱۲ دقیقه', status: 'منتشر شده', author: 'نوید رضایی' },
  { id: 3, title: 'راهنمای کامل کندل‌خوانی', category: 'تحلیل تکنیکال', duration: '۱۵ دقیقه', status: 'پیش‌نویس', author: 'مهدی کریمی' },
]

export const initialVideos = [
  { id: 1, title: 'تحلیل تکنیکال از صفر - جلسه چهارم', category: 'تحلیل تکنیکال', duration: '۳۸ دقیقه', status: 'منتشر شده', color: 'purple-cover' },
  { id: 2, title: 'روان‌شناسی بازارهای مالی', category: 'روان‌شناسی', duration: '۲۲ دقیقه', status: 'منتشر شده', color: 'blue-cover' },
  { id: 3, title: 'استراتژی اسکالپ برای مبتدیان', category: 'استراتژی', duration: '۲۶ دقیقه', status: 'پیش‌نویس', color: 'orange-cover' },
]

export const transactions = [
  ['واریز تتر', '+ ۵۰۰.۰۰ USDT', '۲۶ تیر ۱۴۰۵', 'موفق', 'success'],
  ['اشتراک ماهانه سوکانکس', '- ۲۹.۰۰ USDT', '۲۴ تیر ۱۴۰۵', 'موفق', 'success'],
  ['واریز تتر', '+ ۱,۰۰۰.۰۰ USDT', '۱۸ تیر ۱۴۰۵', 'موفق', 'success'],
]

export const brokers = [
  ['Binance', 'بایننس', 'صرافی بین‌المللی ارزهای دیجیتال', 'B'],
  ['Bitpin', 'بیت‌پین', 'خرید و فروش امن رمزارز در ایران', 'B'],
  ['Nobitex', 'نوبیتکس', 'بازار حرفه‌ای رمزارز', 'N'],
]
