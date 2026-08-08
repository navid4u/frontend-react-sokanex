import { useEffect, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'
import { fieldErrors } from '../api/helpers'
import { isIranMobile, normalizeIranPhone } from '../utils/phone'
import ProductIcon from '../components/ProductIcon'

const AuthStory = () => <section className="auth-story">
  <Link to="/login" className="auth-brand"><img src="/brand/logo-dark.png" alt="سوکانکس" /></Link>
  <div className="auth-story-content"><span className="premium-kicker"><i /> اکو سیستم هوشمند مالی</span><h1>آموزش، تحلیل،<br /><em>سیگنال و لایو ترید</em></h1><p>یک تجربه یکپارچه برای یادگیری، تحلیل بازار، مشاهده فرصت‌ها و همراهی با معامله‌گران حرفه‌ای.</p><div className="login-market-card"><div><span>SOKANEX ECOSYSTEM</span><b>مسیر هوشمند رشد مالی</b></div><div className="market-line"><i /><i /><i /><i /><i /><i /></div><strong>24/7</strong></div></div>
  <div className="auth-trust"><span><ProductIcon name="shield"/></span><p><b>ورود امن و سریع</b><small>با رمز عبور یا رمز یک‌بارمصرف</small></p></div>
</section>

export default function LoginPage() {
  const { login, requestOtp, verifyOtp, isAuthenticated } = useAuth()
  const navigate = useNavigate(); const location = useLocation()
  const [mode, setMode] = useState('password')
  const [form, setForm] = useState({ identifier: '', password: '', code: '' })
  const [otpSent, setOtpSent] = useState(false); const [cooldown, setCooldown] = useState(0)
  const [error, setError] = useState(''); const [message, setMessage] = useState(''); const [loading, setLoading] = useState(false); const [showPassword, setShowPassword] = useState(false)
  useEffect(() => { if (!cooldown) return; const timer = setInterval(() => setCooldown((value) => Math.max(0, value - 1)), 1000); return () => clearInterval(timer) }, [cooldown])
  if (isAuthenticated) return <Navigate to="/dashboard" replace />
  const rawIdentifier = form.identifier.trim()
  const phone = normalizeIranPhone(rawIdentifier)
  const passwordIdentifier = isIranMobile(phone) ? phone : rawIdentifier
  const changeIdentifier = (value) => { setForm((current) => ({ ...current, identifier: value })); setError('') }
  const finish = () => navigate(location.state?.from?.pathname || '/dashboard', { replace: true })
  const passwordLogin = async (event) => {
    event.preventDefault(); if (!passwordIdentifier) return setError('شماره همراه یا نام کاربری را وارد کنید.')
    if (!form.password) return setError('رمز عبور را وارد کنید.')
    setLoading(true); setError('')
    try { await login(passwordIdentifier, form.password); finish() } catch (err) { setError(fieldErrors(err)._form || 'شماره همراه، نام کاربری یا رمز عبور صحیح نیست.') } finally { setLoading(false) }
  }
  const sendOtp = async () => {
    if (!isIranMobile(phone)) return setError('شماره همراه معتبر وارد کنید؛ مانند ۰۹۱۲۱۲۳۴۵۶۷.')
    setLoading(true); setError(''); setMessage('')
    try { await requestOtp(phone); setOtpSent(true); setCooldown(120); setMessage('کد چهاررقمی برای شما ارسال شد.') } catch (err) { setError(fieldErrors(err)._form || 'ارسال کد انجام نشد؛ کمی بعد دوباره تلاش کنید.') } finally { setLoading(false) }
  }
  const otpLogin = async (event) => {
    event.preventDefault(); if (!otpSent) return sendOtp(); if (!/^\d{4}$/.test(form.code)) return setError('کد چهاررقمی را کامل وارد کنید.')
    setLoading(true); setError('')
    try { await verifyOtp(phone, form.code); finish() } catch (err) { setError(fieldErrors(err)._form || 'کد واردشده صحیح نیست یا منقضی شده است.') } finally { setLoading(false) }
  }
  return <main className="auth-universe auth-light" dir="rtl"><div className="auth-aurora auth-aurora-one" /><div className="auth-aurora auth-aurora-two" /><AuthStory />
    <section className="auth-form-zone"><Link to="/login" className="mobile-auth-logo"><img src="/brand/logo-light.png" alt="سوکانکس" /></Link><div className="login-card glass-panel"><div className="auth-card-head"><span>خوش آمدید</span><h2>ورود به سوکانکس</h2><p>روش ورود موردنظر خود را انتخاب کنید.</p></div>
      <div className="auth-mode-tabs"><button type="button" className={mode === 'password' ? 'active' : ''} onClick={() => { setMode('password'); setError('') }}>ورود با رمز عبور</button><button type="button" className={mode === 'otp' ? 'active' : ''} onClick={() => { setMode('otp'); setError('') }}>رمز یک‌بارمصرف</button></div>
      {error && <p className="auth-error">{error}</p>}{message && <p className="auth-success">{message}</p>}
      <form onSubmit={mode === 'password' ? passwordLogin : otpLogin}>
        <label className="auth-field"><span>{mode === 'password' ? 'شماره همراه یا نام کاربری' : 'شماره همراه'}</span><div><b className="auth-field-icon"><ProductIcon name={mode === 'password' ? 'user' : 'phone'} size={19}/></b><input autoComplete="username" inputMode={mode === 'password' ? 'text' : 'tel'} value={form.identifier} onChange={(event) => changeIdentifier(event.target.value)} onBlur={() => { if (mode === 'otp' && isIranMobile(phone)) setForm((current) => ({ ...current, identifier: phone })) }} placeholder={mode === 'password' ? 'شماره همراه یا نام کاربری' : '۰۹۱۲۱۲۳۴۵۶۷'} /></div></label>
        {mode === 'password' ? <label className="auth-field"><span>رمز عبور</span><div><b className="auth-field-icon"><ProductIcon name="key" size={19}/></b><input type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="رمز عبور" /><button type="button" className="password-toggle" onClick={() => setShowPassword((value) => !value)}>{showPassword ? 'پنهان' : 'نمایش'}</button></div></label>
          : otpSent && <label className="auth-field otp-field"><span>کد تأیید</span><div><b className="auth-field-icon">#</b><input inputMode="numeric" autoComplete="one-time-code" maxLength="4" value={form.code} onChange={(event) => setForm({ ...form, code: event.target.value.replace(/\D/g, '').slice(0, 4) })} placeholder="ـ ـ ـ ـ" /></div><button type="button" className="otp-resend" disabled={cooldown > 0 || loading} onClick={sendOtp}>{cooldown ? `ارسال دوباره تا ${cooldown.toLocaleString('fa-IR')} ثانیه` : 'ارسال دوباره کد'}</button></label>}
        <button className="auth-submit" disabled={loading}><span>{loading ? 'لطفاً صبر کنید…' : mode === 'otp' && !otpSent ? 'ارسال رمز یک‌بارمصرف' : 'ورود به داشبورد'}</span><b>←</b></button>
      </form><div className="auth-divider"><span>یا</span></div><p className="auth-switch">هنوز عضو نیستید؟ <Link to="/register">عضویت در اکو سیستم</Link></p></div></section>
  </main>
}
