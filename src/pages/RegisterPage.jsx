import { useMemo, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'
import { fieldErrors } from '../api/helpers'
import { isIranMobile, normalizeIranPhone } from '../utils/phone'

export default function RegisterPage() {
  const { register, isAuthenticated } = useAuth(); const navigate = useNavigate()
  const [form, setForm] = useState({ first_name: '', last_name: '', phone: '', password: '', password_confirm: '' })
  const [errors, setErrors] = useState({}); const [loading, setLoading] = useState(false); const [success, setSuccess] = useState('')
  const strength = useMemo(() => [form.password.length >= 8, /[A-Za-z]/.test(form.password), /\d/.test(form.password), /[^A-Za-z0-9]/.test(form.password)].filter(Boolean).length, [form.password])
  if (isAuthenticated) return <Navigate to="/dashboard" replace />
  const change = (event) => { setForm({ ...form, [event.target.name]: event.target.value }); setErrors({ ...errors, [event.target.name]: '', _form: '' }) }
  const submit = async (event) => {
    event.preventDefault(); const phone = normalizeIranPhone(form.phone); const next = {}
    if (!form.first_name.trim()) next.first_name = 'نام الزامی است.'
    if (!form.last_name.trim()) next.last_name = 'نام خانوادگی الزامی است.'
    if (!isIranMobile(phone)) next.phone = 'شماره همراه معتبر وارد کنید؛ مانند ۰۹۱۲۱۲۳۴۵۶۷.'
    if (form.password.length < 8 || !/[A-Za-z]/.test(form.password) || !/\d/.test(form.password)) next.password = 'رمز باید حداقل ۸ کاراکتر و شامل حرف و عدد باشد.'
    if (form.password !== form.password_confirm) next.password_confirm = 'تکرار رمز عبور یکسان نیست.'
    if (Object.keys(next).length) return setErrors(next)
    setLoading(true); setErrors({})
    try {
      await register({ username: phone, phone, password: form.password, password_confirm: form.password_confirm, first_name: form.first_name.trim(), last_name: form.last_name.trim() })
      setSuccess('عضویت شما با موفقیت انجام شد؛ در حال انتقال به ورود…'); setTimeout(() => navigate('/login'), 1200)
    } catch (error) { setErrors(fieldErrors(error)) } finally { setLoading(false) }
  }
  const field = (name, label, type = 'text', placeholder = '') => <label className="auth-field"><span>{label}</span><div><b className="auth-field-icon">{name === 'phone' ? '☎' : name.includes('password') ? '✦' : '◇'}</b><input name={name} type={type} value={form[name]} onChange={change} onBlur={name === 'phone' ? () => setForm((current) => ({ ...current, phone: normalizeIranPhone(current.phone) })) : undefined} placeholder={placeholder} inputMode={name === 'phone' ? 'tel' : undefined} autoComplete={name.includes('password') ? 'new-password' : name === 'phone' ? 'tel' : 'name'} /></div>{errors[name] && <small>{errors[name]}</small>}</label>
  return <main className="auth-universe auth-light register-universe" dir="rtl"><div className="auth-aurora auth-aurora-one" /><div className="auth-aurora auth-aurora-two" />
    <section className="auth-story"><Link to="/login" className="auth-brand"><img src="/brand/logo-dark.png" alt="سوکانکس" /></Link><div className="auth-story-content"><span className="premium-kicker"><i /> اکو سیستم هوشمند مالی</span><h1>آموزش، تحلیل،<br /><em>سیگنال و لایو ترید</em></h1><p>در چند لحظه عضو شوید و مسیر حرفه‌ای خود را در بازارهای مالی آغاز کنید.</p><div className="auth-benefits"><article><b>01</b><div><strong>ثبت‌نام سریع</strong><small>فقط با نام و شماره همراه</small></div></article><article><b>02</b><div><strong>حساب امن</strong><small>ورود با رمز یا کد یک‌بارمصرف</small></div></article><article><b>03</b><div><strong>مسیر شخصی</strong><small>تکمیل اطلاعات پس از ورود</small></div></article></div></div><div className="auth-trust"><span>◆</span><p><b>شروع ساده، تجربه حرفه‌ای</b><small>عضویت در اکو سیستم سوکانکس</small></p></div></section>
    <section className="auth-form-zone"><Link to="/login" className="mobile-auth-logo"><img src="/brand/logo-light.png" alt="سوکانکس" /></Link><div className="register-card glass-panel"><div className="auth-card-head"><span>عضویت در اکو سیستم</span><h2>حساب خود را بسازید</h2><p>شماره همراه شما نام کاربری حساب خواهد بود.</p></div>{errors._form && <p className="auth-error">{errors._form}</p>}{success && <p className="auth-success">{success}</p>}
      <form onSubmit={submit}><div className="register-name-grid">{field('first_name', 'نام', 'text', 'نام شما')}{field('last_name', 'نام خانوادگی', 'text', 'نام خانوادگی')}</div>{field('phone', 'شماره همراه', 'tel', '۰۹۱۲۱۲۳۴۵۶۷')}<div className="register-name-grid">{field('password', 'رمز امن', 'password', 'حداقل ۸ کاراکتر')}{field('password_confirm', 'تکرار رمز', 'password', 'تکرار رمز عبور')}</div><div className="password-meter"><span><i style={{ width: `${strength * 25}%` }} /></span><small>{strength < 2 ? 'ضعیف' : strength < 4 ? 'مناسب' : 'قدرتمند'}</small></div><div className="registration-note"><span>✓</span><p>با عضویت، قوانین استفاده و سیاست حریم خصوصی سوکانکس را می‌پذیرید.</p></div><button className="auth-submit" disabled={loading}><span>{loading ? 'در حال ساخت حساب…' : 'عضویت در اکو سیستم'}</span><b>←</b></button></form><p className="auth-switch">قبلاً عضو شده‌اید؟ <Link to="/login">ورود به حساب</Link></p>
    </div></section>
  </main>
}
