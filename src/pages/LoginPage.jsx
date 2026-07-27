import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'
import { fieldErrors } from '../api/helpers'

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth(); const navigate = useNavigate(); const location = useLocation()
  const [form, setForm] = useState({ username: '', password: '' }); const [error, setError] = useState(''); const [loading, setLoading] = useState(false); const [showPassword, setShowPassword] = useState(false)
  if (isAuthenticated) return <Navigate to="/dashboard" replace />
  const submit = async (event) => {
    event.preventDefault()
    if (!form.username.trim() || !form.password.trim()) return setError('نام کاربری و رمز عبور را کامل وارد کنید.')
    setLoading(true); setError('')
    try { await login(form.username.trim(), form.password); navigate(location.state?.from?.pathname || '/dashboard', { replace: true }) }
    catch (err) { setError(fieldErrors(err)._form || err?.response?.data?.detail || 'نام کاربری یا رمز عبور صحیح نیست.') } finally { setLoading(false) }
  }
  return <main className="auth-universe" dir="rtl"><div className="auth-aurora auth-aurora-one" /><div className="auth-aurora auth-aurora-two" /><div className="auth-stars" />
    <section className="auth-story"><div className="auth-brand"><img src="/brand/logo-dark.png" alt="سوکانکس" /><span>FINANCIAL INTELLIGENCE</span></div><div className="auth-story-content"><span className="premium-kicker"><i /> اکوسیستم هوشمند بازار مالی</span><h1>دید عمیق‌تر.<br /><em>تصمیم مطمئن‌تر.</em></h1><p>تمام ابزارهای حرفه‌ای شما برای تحلیل، یادگیری و حضور قدرتمند در بازار؛ در یک تجربه یکپارچه و سطح بالا.</p><div className="login-market-card"><div><span>MARKET PULSE</span><b>بازار در یک نگاه</b></div><div className="market-line"><i /><i /><i /><i /><i /><i /></div><strong>+8.42%</strong></div></div><div className="auth-trust"><span>◆</span><p><b>زیرساخت امن و قابل اعتماد</b><small>طراحی‌شده برای معامله‌گران حرفه‌ای</small></p></div></section>
    <section className="auth-form-zone"><Link to="/login" className="mobile-auth-logo"><img src="/brand/logo-dark.png" alt="سوکانکس" /><span>FINANCIAL INTELLIGENCE</span></Link><div className="login-card glass-panel"><div className="auth-card-head"><span>خوش آمدید</span><h2>ورود به فضای اختصاصی</h2><p>برای ادامه، اطلاعات حساب سوکانکس خود را وارد کنید.</p></div>{error && <p className="auth-error">{error}</p>}<form onSubmit={submit}>
      <label className="auth-field"><span>نام کاربری</span><div><b className="auth-field-icon">◈</b><input autoComplete="username" value={form.username} onChange={(event) => setForm({ ...form, username: event.target.value })} placeholder="نام کاربری" /></div></label>
      <label className="auth-field"><span>رمز عبور</span><div><b className="auth-field-icon">✦</b><input type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="رمز عبور" /><button type="button" className="password-toggle" onClick={() => setShowPassword((value) => !value)}>{showPassword ? 'پنهان' : 'نمایش'}</button></div></label>
      <div className="login-options"><label><input type="checkbox" /> مرا به خاطر بسپار</label><span>ورود امن با رمزنگاری</span></div><button className="auth-submit" disabled={loading}><span>{loading ? 'در حال ورود…' : 'ورود به داشبورد'}</span><b>←</b></button>
    </form><div className="auth-divider"><span>یا</span></div><p className="auth-switch">هنوز عضو نیستید؟ <Link to="/register">ساخت حساب جدید</Link></p></div></section>
  </main>
}
