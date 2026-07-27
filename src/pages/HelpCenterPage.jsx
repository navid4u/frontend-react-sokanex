import { Link } from 'react-router-dom'
import { helpTopics } from '../data/helpTopics'

export default function HelpCenterPage() {
  return <div className="page neo-help" dir="rtl">
    <header className="neo-page-head"><div><small>HELP CENTER</small><h1>مرکز راهنمای سوکانکس</h1><p>پاسخ روشن و سریع برای استفاده بهتر از تمام بخش‌های اپلیکیشن.</p></div><span>?</span></header>
    <label className="help-search"><span>⌕</span><input placeholder="چه کمکی از دست ما برمی‌آید؟" /></label>
    <section className="help-grid">{helpTopics.map((topic) => <Link to={`/help/${topic.slug}`} key={topic.slug}><span>{topic.icon}</span><div><h2>{topic.title}</h2><p>{topic.description}</p></div><b>‹</b></Link>)}</section>
    <section className="help-chat"><div><span>◌</span><div><h2>پاسخ موردنظرتان را پیدا نکردید؟</h2><p>در فضای گفت‌وگو سوال خود را با جامعه سوکانکس در میان بگذارید.</p></div></div><Link to="/chat">ورود به گفت‌وگوها</Link></section>
  </div>
}
