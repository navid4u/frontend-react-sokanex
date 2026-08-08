import { useState } from 'react'
import { applyPreferences, defaultPreferences, readPreferences } from '../theme/ThemeProvider'
import { emitFeedback } from '../components/FeedbackProvider'
import { Link } from 'react-router-dom'
import ProductIcon from '../components/ProductIcon'

const options = [
  ['animations', 'انیمیشن‌ها و حرکت‌های رابط', 'ترنزیشن‌ها، افکت ورود کارت‌ها و حرکت‌های ظریف فعال باشند.', 'spark'],
  ['compact', 'چیدمان فشرده', 'فاصله عمودی بخش‌ها برای نمایش اطلاعات بیشتر کاهش پیدا کند.', 'cards'],
  ['largeText', 'متن خواناتر', 'اندازه نوشته‌های رابط کمی بزرگ‌تر و مناسب مطالعه طولانی شود.', 'article'],
  ['highContrast', 'کنتراست بیشتر', 'مرز کارت‌ها و نوشته‌های فرعی واضح‌تر نمایش داده شوند.', 'shield'],
  ['largeControls', 'دکمه‌ها و کنترل‌های بزرگ‌تر', 'سطح لمس دکمه‌ها، فیلدها و گزینه‌ها برای استفاده راحت‌تر افزایش یابد.', 'plus'],
  ['reduceTransparency', 'پنل‌های یکدست‌تر', 'شفافیت و افکت شیشه‌ای کاهش پیدا کند تا متن‌ها خواناتر شوند.', 'wallet'],
  ['quietSuccess', 'اعلان‌های موفقیت آرام', 'پیام‌های سبز معمول نمایش داده نشوند و فقط خطاهای مهم دیده شوند.', 'check'],
  ['hideSystemStatus', 'هدر خلوت‌تر', 'نشانگر وضعیت آنلاین سامانه از بالای صفحه پنهان شود.', 'bell'],
]

export default function SettingsPage() {
  const [preferences, setPreferences] = useState(readPreferences)
  const persist = (next) => {
    setPreferences(next)
    localStorage.setItem('sokanex-preferences', JSON.stringify(next))
    applyPreferences(next)
    window.dispatchEvent(new CustomEvent('sokanex:preferences', { detail: next }))
  }
  const toggle = (key) => persist({ ...preferences, [key]: !preferences[key] })
  const reset = () => {
    persist(defaultPreferences)
    emitFeedback({ type: 'success', title: 'تنظیمات بازنشانی شد', message: 'تنظیمات استاندارد سوکانکس دوباره فعال شد.' })
  }
  return <div className="page settings-page" dir="rtl">
    <section className="settings-hero">
      <div><span>PERSONAL EXPERIENCE</span><h1>تنظیمات تجربه کاربری</h1><p>حالت روشن یا تاریک، اندازه نوشته و جزئیات رابط را متناسب با شیوه استفاده خود تنظیم کنید.</p></div>
      <div className="settings-gear" aria-hidden="true"><i><ProductIcon name="settings" size={34}/></i><span /></div>
    </section>
    <Link className="appearance-entry" to="/settings/appearance"><span><ProductIcon name="spark"/></span><div><h2>شخصی‌سازی ظاهر</h2><p>رنگ اصلی، اندازه متن و سبک نمایش اپلیکیشن</p></div><b>‹</b></Link>
    <section className="settings-primary-links"><Link to="/settings/security"><span><ProductIcon name="shield"/></span><div><h2>امنیت و دستگاه‌ها</h2><p>نشست‌های فعال، دستگاه‌های متصل و سیاست ورود</p></div><b>‹</b></Link><Link to="/activity"><span><ProductIcon name="history"/></span><div><h2>فعالیت‌های اخیر</h2><p>۲۵ رویداد اخیر حساب با تاریخ و جزئیات</p></div><b>‹</b></Link><Link to="/badges"><span><ProductIcon name="crown"/></span><div><h2>نشان‌ها و دستاوردها</h2><p>افتخارات و مسیر رشد حرفه‌ای شما</p></div><b>‹</b></Link></section>
    <section className="settings-grid">
      {options.map(([key, title, description, icon]) => <article className={`settings-option ${preferences[key] ? 'active' : ''}`} key={key}>
        <span className="settings-option-icon"><ProductIcon name={icon}/></span>
        <div><h2>{title}</h2><p>{description}</p></div>
        <button type="button" className="preference-switch" role="switch" aria-checked={preferences[key]} onClick={() => toggle(key)}><i /></button>
      </article>)}
    </section>
    <section className="settings-note"><span><ProductIcon name="shield"/></span><div><b>ذخیره خودکار و خصوصی</b><p>تغییرات روی همین دستگاه ذخیره می‌شوند و اطلاعات شخصی شما برای این تنظیمات به سرور ارسال نمی‌شود.</p></div><button type="button" onClick={reset}>بازنشانی تنظیمات</button></section>
  </div>
}
