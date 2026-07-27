import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'
import { fieldErrors } from '../api/helpers'

const features = [
  ['⌁', 'سیگنال‌ها', 'فرصت‌های اختصاصی بازار'],
  ['⌁', 'تحلیل و آموزش', 'یادگیری مستمر و حرفه‌ای'],
  ['◎', 'جامعه', 'تعامل و شبکه‌سازی'],
]

export default function IntroPage() {
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [step, setStep] = useState('intro')
  const [form, setForm] = useState({ username: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  if (isAuthenticated) return <Navigate to="/dashboard" replace />
  const submit = async (event) => {
    event.preventDefault()
    if (!form.username.trim() || !form.password) return setError('نام کاربری و رمز عبور را کامل وارد کنید.')
    setLoading(true); setError('')
    try {
      await login(form.username, form.password)
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true })
    } catch (requestError) { setError(fieldErrors(requestError)._form || 'نام کاربری یا رمز عبور صحیح نیست.') }
    finally { setLoading(false) }
  }
  return <main className={`neo-intro ${step === 'login' ? 'show-login' : ''}`} dir="rtl">
    <div className="intro-grid" /><div className="intro-orb orb-one" /><div className="intro-orb orb-two" />
    {step === 'intro' ? <section className="intro-shell">
      <div className="intro-brand-mark"><img src="/brand/logo-dark.png" alt="سوکانکس" /></div>
      <div className="intro-title"><h1>Sokan<span>ex</span></h1><div><i /><strong>App</strong><i /></div></div>
      <p className="intro-lead">وب اپلیکیشن و جامعه</p>
      <p className="intro-description">یادگیری، تحلیل، سیگنال و تعامل<br />در یک جامعه حرفه‌ای</p>
      <div className="intro-features">{features.map(([icon, title, text]) => <article key={title}><span>{icon}</span><b>{title}</b><small>{text}</small></article>)}</div>
      <button className="intro-enter" onClick={() => setStep('login')}>ادامه و ورود به اپلیکیشن <b>←</b></button>
      <Link className="intro-register" to="/register">هنوز عضو نیستید؟ ساخت حساب</Link>
      <footer>Sokan<span>ex</span></footer>
    </section> : <section className="intro-login-panel">
      <button className="intro-back" onClick={() => setStep('intro')}>→ بازگشت</button>
      <img src="/brand/logo-dark.png" alt="سوکانکس" />
      <small>WELCOME BACK</small><h1>ورود به سوکانکس</h1><p>برای ادامه وارد فضای اختصاصی خود شوید.</p>
      {error && <div className="intro-login-error">{error}</div>}
      <form onSubmit={submit}>
        <label>نام کاربری<div><span>◇</span><input autoComplete="username" value={form.username} onChange={(event) => setForm({ ...form, username: event.target.value })} placeholder="نام کاربری"/></div></label>
        <label>رمز عبور<div><span>✦</span><input type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="رمز عبور"/><button type="button" onClick={() => setShowPassword((value) => !value)}>{showPassword ? 'پنهان' : 'نمایش'}</button></div></label>
        <button className="intro-enter" disabled={loading}>{loading ? 'در حال ورود…' : 'ورود به داشبورد'} <b>←</b></button>
      </form>
      <p className="intro-login-register">حساب ندارید؟ <Link to="/register">ثبت‌نام در سوکانکس</Link></p>
    </section>}
  </main>
}
