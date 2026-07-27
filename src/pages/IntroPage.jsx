import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'
import { fieldErrors } from '../api/helpers'

const features = [
  ['⌁', 'سیگنال‌ها', 'فرصت‌های اختصاصی بازار'],
  ['⌁', 'تحلیل و آموزش', 'یادگیری مستمر و حرفه‌ای'],
  ['◎', 'جامعه', 'تعامل و شبکه‌سازی'],
]
const slides = [
  { eyebrow: 'SOKANEX APP', title: 'تحلیل، آموزش و تعامل', text: 'همه ابزارهای لازم برای رشد در بازارهای مالی، در یک تجربه یکپارچه و حرفه‌ای.', symbol: 'S' },
  { eyebrow: 'SMART SIGNALS', title: 'فرصت‌ها را دقیق‌تر ببینید', text: 'سیگنال‌های منتخب بازار را همراه تصویر تحلیل، نقاط ورود و مدیریت ریسک بررسی کنید.', symbol: '⌁' },
  { eyebrow: 'PREMIUM ACADEMY', title: 'هر روز حرفه‌ای‌تر شوید', text: 'با مسیرهای آموزشی ساختاریافته، تحلیل‌های تازه و جامعه تخصصی سوکانکس همراه شوید.', symbol: '◈' },
]

export default function IntroPage() {
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [step, setStep] = useState(0)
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
  const slide = slides[step] || slides[0]
  return <main className={`neo-intro ${step === 'login' ? 'show-login' : ''}`} dir="rtl">
    <div className="intro-grid" /><div className="intro-orb orb-one" /><div className="intro-orb orb-two" />
    {typeof step === 'number' ? <section className="intro-shell" key={step}>
      <div className="intro-brand-mark">{step === 0 ? <img src="/brand/logo-dark.png" alt="سوکانکس" /> : <span className="intro-slide-symbol">{slide.symbol}</span>}</div>
      <small className="intro-slide-eyebrow">{slide.eyebrow}</small>
      {step === 0 && <div className="intro-title"><h1>Sokan<span>ex</span></h1><div><i /><strong>App</strong><i /></div></div>}
      <p className="intro-lead">{slide.title}</p>
      <p className="intro-description">{slide.text}</p>
      {step === 0 ? <div className="intro-features">{features.map(([icon, title, text]) => <article key={title}><span>{icon}</span><b>{title}</b><small>{text}</small></article>)}</div> : <div className="intro-visual-lines"><i/><i/><i/><i/><i/></div>}
      <div className="intro-pagination">{slides.map((_, index) => <button type="button" className={step === index ? 'active' : ''} onClick={() => setStep(index)} aria-label={`اسلاید ${index + 1}`} key={index}/>)}</div>
      <button className="intro-enter" onClick={() => step < slides.length - 1 ? setStep(step + 1) : setStep('login')}>{step < slides.length - 1 ? 'ادامه' : 'ورود به اپلیکیشن'} <b>←</b></button>
      {step < slides.length - 1 && <button className="intro-skip" onClick={() => setStep('login')}>رد کردن</button>}
      <Link className="intro-register" to="/register">هنوز عضو نیستید؟ ساخت حساب</Link>
      <footer>Sokan<span>ex</span></footer>
    </section> : <section className="intro-login-panel">
      <button className="intro-back" onClick={() => setStep(slides.length - 1)}>→ بازگشت</button>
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
