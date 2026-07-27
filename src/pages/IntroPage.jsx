import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'

const features = [
  ['⌁', 'سیگنال‌ها', 'فرصت‌های اختصاصی بازار'],
  ['⌁', 'تحلیل و آموزش', 'یادگیری مستمر و حرفه‌ای'],
  ['◎', 'جامعه', 'تعامل و شبکه‌سازی'],
]

export default function IntroPage() {
  const { isAuthenticated } = useAuth()
  if (isAuthenticated) return <Navigate to="/dashboard" replace />
  return <main className="neo-intro" dir="rtl">
    <div className="intro-grid" /><div className="intro-orb orb-one" /><div className="intro-orb orb-two" />
    <section className="intro-shell">
      <div className="intro-brand-mark"><img src="/brand/logo-dark.png" alt="سوکانکس" /></div>
      <div className="intro-title"><h1>Sokan<span>ex</span></h1><div><i /><strong>App</strong><i /></div></div>
      <p className="intro-lead">وب اپلیکیشن و جامعه</p>
      <p className="intro-description">یادگیری، تحلیل، سیگنال و تعامل<br />در یک جامعه حرفه‌ای</p>
      <div className="intro-features">{features.map(([icon, title, text]) => <article key={title}><span>{icon}</span><b>{title}</b><small>{text}</small></article>)}</div>
      <Link className="intro-enter" to="/login">ورود به اپلیکیشن <b>←</b></Link>
      <Link className="intro-register" to="/register">هنوز عضو نیستید؟ ساخت حساب</Link>
      <footer>Sokan<span>ex</span></footer>
    </section>
  </main>
}
