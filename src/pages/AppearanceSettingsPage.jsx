import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const accents = [['blue','#1474ff'],['purple','#8238df'],['cyan','#19b8d0'],['orange','#ee941f'],['rose','#ef4264'],['green','#79bd35']]

export default function AppearanceSettingsPage() {
  const [accent, setAccent] = useState(() => localStorage.getItem('sokanex-accent') || 'blue')
  const [size, setSize] = useState(() => localStorage.getItem('sokanex-font-size') || 'medium')
  const applyAccent = (value) => {
    setAccent(value); localStorage.setItem('sokanex-accent', value)
  }
  const applySize = (value) => {
    setSize(value); localStorage.setItem('sokanex-font-size', value)
  }
  useEffect(() => { document.documentElement.dataset.accent = accent; document.documentElement.dataset.fontSize = size }, [accent, size])
  return <div className="page appearance-page" dir="rtl">
    <header className="neo-page-head compact"><Link to="/settings">←</Link><h1>ظاهر</h1><span>⌕</span></header>
    <section className="appearance-banner"><span>⌁</span><div><h2>شخصی‌سازی ظاهر</h2><p>تنظیم تم و استایل اپلیکیشن</p></div></section>
    <h3>تم اپلیکیشن</h3><section className="theme-choices"><article><i/><span>روشن</span></article><article className="selected"><i/><b>✓</b><span>تاریک</span></article><article><i/><span>سیستم</span></article></section>
    <h3>رنگ اصلی</h3><section className="accent-choices">{accents.map(([key,color]) => <button className={accent===key?'selected':''} style={{'--accent-choice':color}} onClick={()=>applyAccent(key)} key={key}>{accent===key?'✓':''}</button>)}</section>
    <h3>اندازه متن</h3><section className="font-size-choices"><button className={size==='small'?'selected':''} onClick={()=>applySize('small')}>A−</button><button className={size==='medium'?'selected':''} onClick={()=>applySize('medium')}>A</button><button className={size==='large'?'selected':''} onClick={()=>applySize('large')}>A+</button></section>
    <section className="appearance-toggles"><div><span>نمایش چارت</span><small>حالت پیش‌فرض</small><i/></div><div><span>حرکت‌های نرم</span><small>فعال</small><i className="on"/></div></section>
  </div>
}
