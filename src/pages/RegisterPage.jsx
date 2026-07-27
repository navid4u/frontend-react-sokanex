import { useMemo, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'
import { fieldErrors } from '../api/helpers'

const FieldIcon = ({ type }) => <span className="auth-field-icon" aria-hidden="true">{type === 'email' ? '@' : type.includes('password') ? '✦' : type === 'phone' ? '☎' : type === 'username' ? '◈' : '◇'}</span>

export default function RegisterPage() {
  const { register, isAuthenticated } = useAuth(); const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', email: '', phone: '', password: '', password_confirm: '', first_name: '', last_name: '' })
  const [errors, setErrors] = useState({}); const [loading, setLoading] = useState(false); const [success, setSuccess] = useState('')
  const strength = useMemo(() => {
    const password = form.password; let score = 0
    if (password.length >= 8) score += 1; if (/[A-Z]/.test(password)) score += 1; if (/[0-9]/.test(password)) score += 1; if (/[^A-Za-z0-9]/.test(password)) score += 1
    return score
  }, [form.password])
  if (isAuthenticated) return <Navigate to="/dashboard" replace />
  const change = (event) => { setForm({ ...form, [event.target.name]: event.target.value }); setErrors({ ...errors, [event.target.name]: '', _form: '' }) }
  const submit = async (event) => {
    event.preventDefault(); const nextErrors = {}
    if (!form.first_name.trim()) nextErrors.first_name = 'نام الزامی است.'
    if (!form.last_name.trim()) nextErrors.last_name = 'نام خانوادگی الزامی است.'
    if (!form.username.trim()) nextErrors.username = 'نام کاربری الزامی است.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = 'ایمیل معتبر وارد کنید.'
    if (!/^09\d{9}$/.test(form.phone.trim())) nextErrors.phone = 'شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم باشد.'
    if (form.password.length < 8) nextErrors.password = 'رمز عبور باید حداقل ۸ کاراکتر باشد.'
    if (form.password !== form.password_confirm) nextErrors.password_confirm = 'تکرار رمز عبور با رمز عبور یکسان نیست.'
    if (Object.keys(nextErrors).length) return setErrors(nextErrors)
    setLoading(true); setErrors({})
    try {
      await register({
        username: form.username.trim().toLowerCase(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        password: form.password,
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
      })
      setSuccess('حساب شما با موفقیت ساخته شد؛ در حال انتقال به صفحه ورود…')
      setTimeout(() => navigate('/login'), 1500)
    } catch (error) { setErrors(fieldErrors(error)) } finally { setLoading(false) }
  }
  const field = (name, label, type = 'text', placeholder = '') => <label className="auth-field"><span>{label}</span><div><FieldIcon type={name} /><input name={name} type={type} value={form[name]} onChange={change} placeholder={placeholder} inputMode={name === 'phone' ? 'tel' : undefined} autoComplete={name.includes('password') ? 'new-password' : name === 'phone' ? 'tel' : name} /></div>{errors[name] && <small>{errors[name]}</small>}</label>
  return <main className="auth-universe register-universe" dir="rtl">
    <div className="auth-aurora auth-aurora-one" /><div className="auth-aurora auth-aurora-two" /><div className="auth-stars" />
    <section className="auth-story">
      <Link to="/login" className="auth-brand"><img src="/brand/logo-dark.png" alt="سوکانکس" /><span>FINANCIAL INTELLIGENCE</span></Link>
      <div className="auth-story-content"><span className="premium-kicker"><i /> شروع یک مسیر حرفه‌ای</span><h1>به نسل تازه‌ی<br /><em>تصمیم‌گیری مالی</em> بپیوندید.</h1><p>تحلیل بازار، سیگنال‌های منتخب، آموزش ساختاریافته و جامعه معامله‌گران؛ در یک اکوسیستم امن و هوشمند.</p>
        <div className="auth-benefits"><article><b>01</b><div><strong>دسترسی سطح‌بندی‌شده</strong><small>محتوا متناسب با سطح حرفه‌ای شما</small></div></article><article><b>02</b><div><strong>امنیت و شفافیت</strong><small>زیرساخت مطمئن برای تجربه‌ای آرام</small></div></article><article><b>03</b><div><strong>رشد پیوسته</strong><small>از یادگیری تا تصمیم‌گیری حرفه‌ای</small></div></article></div>
      </div>
      <div className="auth-trust"><span>◆</span><p><b>محیط حرفه‌ای و یکپارچه</b><small>برای کاربران جدی بازارهای مالی</small></p></div>
    </section>
    <section className="auth-form-zone"><Link to="/login" className="mobile-auth-logo"><img src="/brand/logo-dark.png" alt="سوکانکس" /><span>FINANCIAL INTELLIGENCE</span></Link><div className="register-card glass-panel"><div className="auth-card-head"><span>عضویت در سوکانکس</span><h2>حساب حرفه‌ای خود را بسازید</h2><p>اطلاعات پایه را وارد کنید؛ حساب شما با سطح دسترسی ۱ ایجاد می‌شود.</p></div>
      {errors._form && <p className="auth-error">{errors._form}</p>}{success && <p className="auth-success">{success}</p>}
      <form onSubmit={submit}><div className="register-name-grid">{field('first_name', 'نام', 'text', 'مثلاً امیر')}{field('last_name', 'نام خانوادگی', 'text', 'مثلاً رضایی')}</div>{field('username', 'نام کاربری', 'text', 'نام کاربری یکتا')}{field('email', 'ایمیل', 'email', 'name@example.com')}{field('phone', 'شماره موبایل', 'tel', '09120000000')}<div className="register-name-grid">{field('password', 'رمز عبور', 'password', 'حداقل ۸ کاراکتر')}{field('password_confirm', 'تکرار رمز عبور', 'password', 'رمز عبور را دوباره وارد کنید')}</div>
        <div className="password-meter"><span><i style={{ width: `${strength * 25}%` }} /></span><small>{strength < 2 ? 'ضعیف' : strength < 4 ? 'مناسب' : 'قدرتمند'}</small></div>
        <div className="registration-note"><span>✓</span><p>با ساخت حساب، قوانین استفاده و سیاست حریم خصوصی سوکانکس را می‌پذیرید.</p></div>
        <button className="auth-submit" disabled={loading}><span>{loading ? 'در حال ساخت حساب…' : 'ایجاد حساب کاربری'}</span><b>←</b></button>
      </form><p className="auth-switch">قبلاً حساب ساخته‌اید؟ <Link to="/login">ورود به حساب</Link></p>
    </div></section>
  </main>
}
