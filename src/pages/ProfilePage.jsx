import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'
import accountsApi from '../api/accounts.api'
import { fieldErrors, mediaUrl, toFormData } from '../api/helpers'
import { formatDate } from '../utils/formatters'

const roles = { SUPER_ADMIN: 'سوپرادمین', ADMIN: 'مدیر', TRADER: 'تریدر', EMPLOYEE: 'کارمند', USER: 'کاربر' }
const tabs = [
  ['identity', 'هویت و تماس', 'اطلاعات پایه و محل زندگی'],
  ['career', 'شغل و وضعیت مالی', 'شناخت بهتر مسیر حرفه‌ای'],
  ['trading', 'پروفایل سرمایه‌گذاری', 'تجربه، بازار و ریسک‌پذیری'],
  ['lifestyle', 'یادگیری و سبک زندگی', 'برنامه شخصی و علایق'],
]
const choices = {
  gender: [['', 'انتخاب نشده'], ['MALE', 'مرد'], ['FEMALE', 'زن'], ['OTHER', 'سایر'], ['PREFER_NOT_TO_SAY', 'ترجیح می‌دهم نگویم']],
  marital_status: [['', 'انتخاب نشده'], ['SINGLE', 'مجرد'], ['MARRIED', 'متأهل'], ['DIVORCED', 'جداشده'], ['WIDOWED', 'همسر فوت‌شده'], ['PREFER_NOT_TO_SAY', 'ترجیح می‌دهم نگویم']],
  education_level: [['', 'انتخاب نشده'], ['HIGH_SCHOOL', 'دیپلم'], ['ASSOCIATE', 'کاردانی'], ['BACHELOR', 'کارشناسی'], ['MASTER', 'کارشناسی ارشد'], ['DOCTORATE', 'دکتری'], ['OTHER', 'سایر']],
  monthly_income_range: [['', 'انتخاب نشده'], ['NO_INCOME', 'بدون درآمد'], ['UNDER_500', 'کمتر از ۵۰۰'], ['500_1000', '۵۰۰ تا ۱٬۰۰۰'], ['1000_3000', '۱٬۰۰۰ تا ۳٬۰۰۰'], ['3000_5000', '۳٬۰۰۰ تا ۵٬۰۰۰'], ['5000_10000', '۵٬۰۰۰ تا ۱۰٬۰۰۰'], ['OVER_10000', 'بیشتر از ۱۰٬۰۰۰'], ['PREFER_NOT_TO_SAY', 'ترجیح می‌دهم نگویم']],
  risk_tolerance: [['', 'انتخاب نشده'], ['LOW', 'کم‌ریسک'], ['MEDIUM', 'متعادل'], ['HIGH', 'ریسک‌پذیر']],
  trading_frequency: [['', 'انتخاب نشده'], ['NEVER', 'هنوز معامله نکرده‌ام'], ['RARELY', 'به‌ندرت'], ['WEEKLY', 'هفتگی'], ['DAILY', 'روزانه'], ['MULTIPLE_DAILY', 'چند بار در روز']],
  preferred_learning_time: [['', 'انتخاب نشده'], ['MORNING', 'صبح'], ['AFTERNOON', 'بعدازظهر'], ['EVENING', 'عصر'], ['NIGHT', 'شب'], ['FLEXIBLE', 'شناور']],
}
const markets = [['FOREX', 'فارکس'], ['CRYPTO', 'رمزارز'], ['STOCKS', 'سهام'], ['GOLD', 'طلا'], ['INDICES', 'شاخص‌ها'], ['COMMODITIES', 'کالاها']]
const blankDetails = {
  bio: '', birth_date: '', gender: '', country: '', city: '', address: '', postal_code: '', marital_status: '',
  education_level: '', occupation: '', job_title: '', company_name: '', monthly_income_range: '', income_currency: '',
  income_sources: [], financial_dependents: '', trading_experience_years: '', risk_tolerance: '', investment_goal: '',
  preferred_markets: [], trading_frequency: '', daily_free_time_minutes: '', learning_hours_weekly: '',
  preferred_learning_time: '', exercise_days_per_week: '', sleep_hours_average: '', interests: [], habits: {}, onboarding_answers: {},
}
const numericFields = ['financial_dependents', 'trading_experience_years', 'daily_free_time_minutes', 'learning_hours_weekly', 'exercise_days_per_week', 'sleep_hours_average']
const Icon = ({ name }) => {
  const paths = {
    identity: <><circle cx="12" cy="8" r="3"/><path d="M5.5 20c.6-4 2.8-6 6.5-6s5.9 2 6.5 6"/></>,
    career: <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2"/></>,
    trading: <><path d="M4 18V9m6 9V4m6 14v-6m4 6H2"/><path d="m3 7 5-4 5 5 7-6"/></>,
    lifestyle: <><path d="M12 21c5-3 8-7 8-12-4 0-6 1-8 4-2-3-4-4-8-4 0 5 3 9 8 12Z"/><path d="M12 13v8"/></>,
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>
}
const SelectField = ({ label, name, value, onChange, error }) => <label>{label}<select value={value || ''} onChange={(event) => onChange(name, event.target.value)}>{choices[name].map(([key, text]) => <option key={key} value={key}>{text}</option>)}</select>{error && <small>{error}</small>}</label>
const InputField = ({ label, name, value, onChange, error, ...props }) => <label>{label}<input value={value ?? ''} onChange={(event) => onChange(name, event.target.value)} {...props}/>{error && <small>{error}</small>}</label>

export default function ProfilePage() {
  const { user, updateProfile } = useAuth()
  const [basic, setBasic] = useState({ first_name: user?.first_name || '', last_name: user?.last_name || '', phone: user?.phone || '', avatar: null })
  const [details, setDetails] = useState(blankDetails)
  const [tab, setTab] = useState('identity')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [serverUnavailable, setServerUnavailable] = useState(false)
  const [preview, setPreview] = useState('')
  const previewUrl = useRef('')

  useEffect(() => {
    let active = true
    accountsApi.profileDetails().then(({ data }) => {
      if (active) {
        setDetails({ ...blankDetails, ...(data?.data || data) })
        setServerUnavailable(false)
        setErrors({})
      }
    }).catch(() => {
      if (active) {
        // Older deployments and CDN-generated 404 responses may not expose
        // status/CORS to the browser. Keep the base profile usable either way.
        setServerUnavailable(true)
        setErrors({})
      }
    }).finally(() => active && setLoading(false))
    return () => { active = false; if (previewUrl.current) URL.revokeObjectURL(previewUrl.current) }
  }, [])

  const completion = details.profile_completion || 0
  const avatar = preview || mediaUrl(user?.avatar)
  const displayName = [user?.first_name, user?.last_name].filter(Boolean).join(' ') || user?.username
  const interestsText = useMemo(() => (details.interests || []).join('، '), [details.interests])
  const incomeText = useMemo(() => (details.income_sources || []).join('، '), [details.income_sources])
  if (!user) return null

  const change = (name, value) => {
    setDetails((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '', _form: '' }))
  }
  const chooseAvatar = (file) => {
    if (previewUrl.current) URL.revokeObjectURL(previewUrl.current)
    previewUrl.current = file ? URL.createObjectURL(file) : ''
    setPreview(previewUrl.current)
    setBasic((current) => ({ ...current, avatar: file || null }))
  }
  const toggleMarket = (market) => change('preferred_markets', details.preferred_markets.includes(market) ? details.preferred_markets.filter((item) => item !== market) : [...details.preferred_markets, market])
  const payload = () => Object.fromEntries(Object.entries(details).filter(([key]) => !['id', 'username', 'email', 'profile_completion', 'created_at', 'updated_at'].includes(key)).map(([key, value]) => [key, numericFields.includes(key) && value === '' ? null : value]))
  const saveAll = async (event) => {
    event.preventDefault()
    setErrors({}); setSaving(true)
    try {
      let savedDetails = null
      if (!serverUnavailable) {
        const { data } = await accountsApi.updateProfileDetails(payload(), { skipFeedback: true })
        savedDetails = data?.data || data
      }
      await updateProfile(toFormData(basic), { skipFeedback: true })
      if (savedDetails) setDetails({ ...blankDetails, ...savedDetails })
      setBasic((current) => ({ ...current, avatar: null }))
      setPreview('')
      window.dispatchEvent(new CustomEvent('sokanex:feedback', { detail: {
        type: 'success',
        title: serverUnavailable ? 'اطلاعات پایه ذخیره شد' : 'پرونده کامل ذخیره شد',
        message: serverUnavailable
          ? 'نام، تلفن و تصویر ذخیره شدند؛ ذخیره اطلاعات تکمیلی در حال حاضر در دسترس نیست.'
          : 'تمام اطلاعات حساب کاربری با موفقیت به‌روزرسانی شد.',
      } }))
    } catch (error) {
      setErrors(fieldErrors(error))
      if (error?.response?.status === 404) setServerUnavailable(true)
    } finally { setSaving(false) }
  }

  return <div className="page profile-command" dir="rtl">
    <section className="profile-hero">
      <div className="profile-identity">
        <div className="profile-avatar-shell">{avatar ? <img src={avatar} alt="تصویر پروفایل"/> : <span>{displayName?.[0]}</span>}<label title="تغییر تصویر"><input type="file" accept="image/*" onChange={(event) => chooseAvatar(event.target.files?.[0])}/>+</label></div>
        <div><p>ACCOUNT INTELLIGENCE</p><h1>{displayName}</h1><span>@{user.username} · {roles[user.role] || user.role}</span></div>
      </div>
      <div className="profile-hero-stats">
        <article><b>{user.access_level || 1}</b><span>سطح دسترسی</span></article>
        <article><b>{user.is_verified ? 'فعال' : 'در انتظار'}</b><span>وضعیت احراز</span></article>
        <article className="completion-stat"><div style={{ '--completion': `${completion * 3.6}deg` }}><b>{completion}٪</b></div><span>تکمیل پروفایل</span></article>
      </div>
    </section>

    <section className="account-hub-links"><Link to="/upgrade"><span>♛</span><div><b>اشتراک و سطح دسترسی</b><small>مشاهده پلن و درخواست ارتقا</small></div></Link><Link to="/activity"><span>⌁</span><div><b>فعالیت‌های اخیر</b><small>۲۵ رویداد آخر حساب شما</small></div></Link><Link to="/badges"><span>◆</span><div><b>نشان‌ها و دستاوردها</b><small>افتخارات و مسیر رشد شما</small></div></Link><Link to="/settings/security"><span>◇</span><div><b>امنیت حساب</b><small>دستگاه‌ها و نشست‌های فعال</small></div></Link></section>

    {serverUnavailable && <div className="profile-server-note"><b>اطلاعات پایه قابل ویرایش است</b><span>ذخیره بخش اطلاعات تکمیلی موقتاً در دسترس نیست. همچنان می‌توانید نام، تلفن و تصویر حساب خود را به‌روزرسانی کنید.</span></div>}

    <form onSubmit={saveAll} className="profile-workspace">
      <aside className="profile-nav">
        <div><small>پرونده هوشمند کاربر</small><strong>شناخت بهتر، تجربه شخصی‌تر</strong></div>
        {tabs.map(([key, title, subtitle], index) => <button type="button" key={key} className={tab === key ? 'active' : ''} onClick={() => setTab(key)}><span><Icon name={key}/></span><b>{String(index + 1).padStart(2, '0')}</b><div><strong>{title}</strong><small>{subtitle}</small></div></button>)}
        <footer><span>عضویت از</span><b>{formatDate(user.created_at) || '—'}</b></footer>
      </aside>

      <section className="profile-form-panel">
        <header><div><small>PROFILE / {tab.toUpperCase()}</small><h2>{tabs.find(([key]) => key === tab)?.[1]}</h2><p>{tabs.find(([key]) => key === tab)?.[2]}</p></div><span>{tabs.findIndex(([key]) => key === tab) + 1} / {tabs.length}</span></header>
        {loading ? <div className="profile-loading loading-state">در حال دریافت پرونده کاربری…</div> : <>
          {tab === 'identity' && <div className="profile-fields">
            <InputField label="نام" name="first_name" value={basic.first_name} onChange={(name, value) => setBasic({ ...basic, [name]: value })}/>
            <InputField label="نام خانوادگی" name="last_name" value={basic.last_name} onChange={(name, value) => setBasic({ ...basic, [name]: value })}/>
            <InputField label="شماره تلفن" name="phone" value={basic.phone} onChange={(name, value) => setBasic({ ...basic, [name]: value })} error={errors.phone}/>
            <InputField label="تاریخ تولد" name="birth_date" type="date" value={details.birth_date} onChange={change} error={errors.birth_date}/>
            <SelectField label="جنسیت" name="gender" value={details.gender} onChange={change} error={errors.gender}/>
            <SelectField label="وضعیت تأهل" name="marital_status" value={details.marital_status} onChange={change} error={errors.marital_status}/>
            <InputField label="کشور" name="country" value={details.country} onChange={change} error={errors.country}/>
            <InputField label="شهر" name="city" value={details.city} onChange={change} error={errors.city}/>
            <InputField label="کد پستی" name="postal_code" value={details.postal_code} onChange={change} error={errors.postal_code}/>
            <label className="span-all">آدرس<textarea rows="3" value={details.address} onChange={(event) => change('address', event.target.value)}/></label>
            <label className="span-all">درباره من<textarea rows="4" value={details.bio} onChange={(event) => change('bio', event.target.value)} placeholder="چند خط درباره تجربه، علایق و مسیر حرفه‌ای خود بنویسید."/></label>
          </div>}
          {tab === 'career' && <div className="profile-fields">
            <SelectField label="آخرین مدرک تحصیلی" name="education_level" value={details.education_level} onChange={change} error={errors.education_level}/>
            <InputField label="حوزه فعالیت" name="occupation" value={details.occupation} onChange={change}/>
            <InputField label="عنوان شغلی" name="job_title" value={details.job_title} onChange={change}/>
            <InputField label="نام شرکت یا مجموعه" name="company_name" value={details.company_name} onChange={change}/>
            <SelectField label="محدوده درآمد ماهانه" name="monthly_income_range" value={details.monthly_income_range} onChange={change} error={errors.monthly_income_range}/>
            <InputField label="واحد درآمد" name="income_currency" value={details.income_currency} onChange={change} placeholder="مثلاً USD یا IRR"/>
            <InputField label="تعداد افراد تحت تکفل" name="financial_dependents" type="number" min="0" value={details.financial_dependents} onChange={change}/>
            <label className="span-all">منابع درآمد <input value={incomeText} onChange={(event) => change('income_sources', event.target.value.split(/[،,]/).map((item) => item.trim()).filter(Boolean))}/><small>موارد را با ویرگول جدا کنید؛ مانند حقوق، سرمایه‌گذاری، کسب‌وکار.</small></label>
          </div>}
          {tab === 'trading' && <div className="profile-fields">
            <InputField label="سابقه معامله (سال)" name="trading_experience_years" type="number" min="0" step=".1" value={details.trading_experience_years} onChange={change}/>
            <SelectField label="میزان ریسک‌پذیری" name="risk_tolerance" value={details.risk_tolerance} onChange={change}/>
            <SelectField label="دفعات معامله" name="trading_frequency" value={details.trading_frequency} onChange={change}/>
            <div className="span-all market-selector"><label>بازارهای مورد علاقه</label><div>{markets.map(([key, label]) => <button type="button" className={details.preferred_markets.includes(key) ? 'active' : ''} onClick={() => toggleMarket(key)} key={key}><i>{details.preferred_markets.includes(key) ? '✓' : '+'}</i>{label}</button>)}</div>{errors.preferred_markets && <small>{errors.preferred_markets}</small>}</div>
            <label className="span-all">هدف سرمایه‌گذاری<textarea rows="5" value={details.investment_goal} onChange={(event) => change('investment_goal', event.target.value)} placeholder="مثلاً حفظ ارزش دارایی، درآمد مستمر یا رشد بلندمدت سرمایه"/></label>
          </div>}
          {tab === 'lifestyle' && <div className="profile-fields">
            <InputField label="زمان آزاد روزانه (دقیقه)" name="daily_free_time_minutes" type="number" min="0" max="1440" value={details.daily_free_time_minutes} onChange={change}/>
            <InputField label="ساعت یادگیری هفتگی" name="learning_hours_weekly" type="number" min="0" max="168" step=".1" value={details.learning_hours_weekly} onChange={change}/>
            <SelectField label="زمان ترجیحی یادگیری" name="preferred_learning_time" value={details.preferred_learning_time} onChange={change}/>
            <InputField label="روزهای ورزش در هفته" name="exercise_days_per_week" type="number" min="0" max="7" value={details.exercise_days_per_week} onChange={change}/>
            <InputField label="میانگین خواب (ساعت)" name="sleep_hours_average" type="number" min="0" max="24" step=".1" value={details.sleep_hours_average} onChange={change}/>
            <label className="span-all">علایق <input value={interestsText} onChange={(event) => change('interests', event.target.value.split(/[،,]/).map((item) => item.trim()).filter(Boolean))}/><small>موارد را با ویرگول جدا کنید.</small></label>
            <label className="span-all">بزرگ‌ترین چالش شما در بازار چیست؟<textarea rows="3" value={details.onboarding_answers?.biggest_trading_challenge || ''} onChange={(event) => change('onboarding_answers', { ...details.onboarding_answers, biggest_trading_challenge: event.target.value })}/></label>
            <label className="span-all">از آکادمی چه انتظاری دارید؟<textarea rows="3" value={details.onboarding_answers?.learning_goal || ''} onChange={(event) => change('onboarding_answers', { ...details.onboarding_answers, learning_goal: event.target.value })}/></label>
          </div>}
        </>}
        {errors._form && <p className="profile-error">{errors._form}</p>}
        <footer className="profile-actions"><div><span>ذخیره امن</span><small>اطلاعات شما فقط برای شخصی‌سازی تجربه استفاده می‌شود.</small></div><button disabled={saving || loading}>{saving ? 'در حال ذخیره…' : 'ذخیره پرونده کاربری'}<b>←</b></button></footer>
      </section>
    </form>
  </div>
}
