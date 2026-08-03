import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { applyTheme } from '../theme/ThemeProvider'

const accents = [
  ['blue', '#1474ff'], ['purple', '#8238df'], ['cyan', '#19b8d0'],
  ['orange', '#ee941f'], ['emerald', '#18ad7d'], ['green', '#79bd35'],
]
const readBoolean = (key, fallback) => {
  const value = localStorage.getItem(key)
  return value === null ? fallback : value === 'true'
}

export default function AppearanceSettingsPage() {
  const [theme, setTheme] = useState(() => localStorage.getItem('sokanex-theme') || 'light')
  const [accent, setAccent] = useState(() => localStorage.getItem('sokanex-accent') || 'blue')
  const [size, setSize] = useState(() => localStorage.getItem('sokanex-font-size') || 'medium')
  const [surface, setSurface] = useState(() => localStorage.getItem('sokanex-surface') || 'navy')
  const [charts, setCharts] = useState(() => readBoolean('sokanex-show-charts', true))
  const [motion, setMotion] = useState(() => readBoolean('sokanex-soft-motion', true))

  useEffect(() => {
    const root = document.documentElement
    root.dataset.accent = accent
    root.dataset.fontSize = size
    root.dataset.surface = surface
    root.classList.toggle('hide-market-charts', !charts)
    root.classList.toggle('appearance-reduce-motion', !motion)
    localStorage.setItem('sokanex-accent', accent)
    localStorage.setItem('sokanex-font-size', size)
    localStorage.setItem('sokanex-surface', surface)
    localStorage.setItem('sokanex-show-charts', String(charts))
    localStorage.setItem('sokanex-soft-motion', String(motion))
    localStorage.setItem('sokanex-theme', theme)
    applyTheme(theme)
  }, [accent, size, surface, charts, motion, theme])

  return <div className="page appearance-page" dir="rtl">
    <header className="neo-page-head compact"><Link to="/settings">→</Link><h1>ظاهر</h1><span>✦</span></header>
    <section className="appearance-banner"><span>⌁</span><div><h2>شخصی‌سازی ظاهر</h2><p>رنگ، اندازه متن و حرکت‌های رابط را مطابق سلیقه خود تنظیم کنید.</p></div></section>
    <h3>حالت نمایش</h3>
    <section className="theme-choices">
      {[['light', 'روشن'], ['dark', 'تاریک'], ['system', 'هماهنگ با دستگاه']].map(([key, label]) =>
        <button type="button" className={theme === key ? 'selected' : ''} onClick={() => setTheme(key)} key={key}><i /><b>✓</b><span>{label}</span></button>)}
    </section>
    <h3>سبک پنل‌ها در حالت تاریک</h3>
    <section className="surface-choices">{[['navy', 'سرمه‌ای'], ['midnight', 'نیمه‌شب']].map(([key, label]) => <button type="button" className={surface === key ? 'selected' : ''} onClick={() => setSurface(key)} key={key}>{label}</button>)}</section>
    <h3>رنگ اصلی</h3>
    <section className="accent-choices">{accents.map(([key, color]) => <button type="button" aria-label={`رنگ ${key}`} className={accent === key ? 'selected' : ''} style={{ '--accent-choice': color }} onClick={() => setAccent(key)} key={key}>{accent === key ? '✓' : ''}</button>)}</section>
    <h3>اندازه متن</h3>
    <section className="font-size-choices"><button className={size === 'small' ? 'selected' : ''} onClick={() => setSize('small')}>A−</button><button className={size === 'medium' ? 'selected' : ''} onClick={() => setSize('medium')}>A</button><button className={size === 'large' ? 'selected' : ''} onClick={() => setSize('large')}>A+</button></section>
    <section className="appearance-toggles">
      <button type="button" onClick={() => setCharts((value) => !value)}><span>نمایش نمودارها<small>{charts ? 'فعال' : 'غیرفعال'}</small></span><i className={charts ? 'on' : ''} /></button>
      <button type="button" onClick={() => setMotion((value) => !value)}><span>حرکت‌های نرم<small>{motion ? 'فعال' : 'کاهش‌یافته'}</small></span><i className={motion ? 'on' : ''} /></button>
    </section>
  </div>
}
