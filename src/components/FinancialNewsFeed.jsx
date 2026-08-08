import { useEffect, useMemo, useState } from 'react'
import productApi from '../api/product.api'
import { publicFinancialNews } from '../api/public-market'
import ProductIcon from './ProductIcon'

const listOf = (payload) => payload?.data?.results || payload?.results || payload?.data || payload || []
const clean = (value = '') => String(value).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
const NewsCard = ({ item, english = false }) => <a className="financial-news-card" href={item.url || item.link} target="_blank" rel="noopener noreferrer" dir={english ? 'ltr' : 'rtl'}>
  <header><span>{item.source_name || item.source || (english ? 'International' : 'منبع فارسی')}</span><time>{item.published_at ? new Date(item.published_at).toLocaleString(english ? 'en-US' : 'fa-IR', { dateStyle:'short', timeStyle:'short' }) : ''}</time></header>
  <h3>{item.title}</h3><p>{clean(item.summary || item.description).slice(0, 190)}</p><footer>{english ? 'Read source' : 'مشاهده در منبع اصلی'} <b>↗</b></footer>
</a>

export default function FinancialNewsFeed({ compact = false }) {
  const [items,setItems]=useState([]);const[state,setState]=useState('loading')
  useEffect(()=>{let active=true;(async()=>{const primary=await productApi.newsFeed({limit:20}).then(({data})=>listOf(data)).catch(()=>[]);const fallback=primary.length?[]:await publicFinancialNews().catch(()=>[]);if(!active)return;const rows=primary.length?primary:fallback;setItems(Array.isArray(rows)?rows:[]);setState(rows.length?'ready':'empty')})();return()=>{active=false}},[])
  const persian=useMemo(()=>items.filter(x=>(x.language||'fa').toLowerCase().startsWith('fa')).slice(0,5),[items]);const english=useMemo(()=>items.filter(x=>(x.language||'').toLowerCase().startsWith('en')).slice(0,5),[items])
  if(compact){const ticker=persian.slice(0,5);return <section className="dashboard-news-ticker"><a className="news-ticker-label" href="/economic-calendar"><ProductIcon name="news" size={19}/><span>نبض اخبار مالی</span></a>{state==='loading'?<div className="news-ticker-loading"><i className="spinner"/></div>:state==='empty'?<div className="news-ticker-empty">خبر تازه‌ای دریافت نشد</div>:<div className="news-ticker-viewport"><div className="news-ticker-track">{[0,1].map(group=><div className="news-ticker-group" aria-hidden={group===1} key={group}>{ticker.map(item=><a href={item.url||item.link} target="_blank" rel="noopener noreferrer" key={`${group}-${item.id||item.url||item.link}`}><i/><span>{item.title}</span></a>)}</div>)}</div></div>}<a className="news-ticker-more" href="/economic-calendar">مشاهده همه ←</a></section>}
  return <section className="financial-news-feed"><header><div><small>CURATED FINANCIAL NEWS</small><h2>اخبار منتخب بازار</h2><p>عنوان و خلاصه خبر مستقیماً از RSS منابع معتبر دریافت می‌شود.</p></div><ProductIcon name="news" size={30}/></header>{state==='loading'?<div className="widget-state"><i className="spinner"/></div>:state==='error'?<div className="widget-state error"><ProductIcon name="alert"/><div><b>دریافت خبرها انجام نشد</b><span>سرویس تجمیع RSS باید در بک‌اند فعال باشد.</span></div></div>:state==='empty'?<div className="widget-state"><b>خبر تازه‌ای موجود نیست.</b></div>:<><div className="news-language-head"><span>خبرهای فارسی</span><small>۵ خبر تازه از منابع داخلی</small></div><div className="financial-news-grid persian">{persian.map(item=><NewsCard item={item} key={item.id||item.url||item.link}/>)}</div><div className="news-language-head international"><span>International sources</span><small>5 latest global market stories</small></div><div className="financial-news-grid international">{english.map(item=><NewsCard item={item} english key={item.id||item.url||item.link}/>)}</div></>}</section>
}
