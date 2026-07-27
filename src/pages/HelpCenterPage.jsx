import { Link } from 'react-router-dom'

const topics = [
  ['شروع کار با سوکانکس', 'راهنمای ورود، تکمیل حساب و آشنایی با داشبورد', '◈'],
  ['سیگنال‌ها و تحلیل بازار', 'نحوه مشاهده سیگنال‌ها، سطوح دسترسی و جزئیات تحلیل', '⌁'],
  ['آکادمی و دوره‌ها', 'پیداکردن دوره مناسب و ادامه مسیر یادگیری', '▣'],
  ['حساب و امنیت', 'ویرایش اطلاعات، رمز عبور و تنظیمات حریم خصوصی', '◇'],
  ['مدیریت اشتراک', 'سطوح حساب، درخواست ارتقا و امکانات حرفه‌ای', '♛'],
  ['پرسش‌های پرتکرار', 'پاسخ سریع به سوال‌های متداول کاربران', '?'],
]

export default function HelpCenterPage() {
  return <div className="page neo-help" dir="rtl">
    <header className="neo-page-head"><div><small>HELP CENTER</small><h1>مرکز راهنمای سوکانکس</h1><p>پاسخ روشن و سریع برای استفاده بهتر از تمام بخش‌های اپلیکیشن.</p></div><span>?</span></header>
    <label className="help-search"><span>⌕</span><input placeholder="چه کمکی از دست ما برمی‌آید؟" /></label>
    <section className="help-grid">{topics.map(([title, text, icon]) => <article key={title}><span>{icon}</span><div><h2>{title}</h2><p>{text}</p></div><b>‹</b></article>)}</section>
    <section className="help-chat"><div><span>◌</span><div><h2>پاسخ موردنظرتان را پیدا نکردید؟</h2><p>در فضای گفت‌وگو سوال خود را با جامعه سوکانکس در میان بگذارید.</p></div></div><Link to="/chat">ورود به گفت‌وگوها</Link></section>
  </div>
}
