import { useEffect, useState } from 'react'
import productApi from '../api/product.api'
import ProductIcon from '../components/ProductIcon'
import FinancialNewsFeed from '../components/FinancialNewsFeed'

export default function EconomicCalendarPage() {
  const today = new Date().toISOString().slice(0,10)
  const [filters,setFilters]=useState({ date:today,currency:'',impact:'' })
  const [rows,setRows]=useState([]); const [state,setState]=useState('loading')
  useEffect(()=>{ let active=true; setState('loading'); productApi.economicCalendar(filters).then(({data})=>{if(!active)return; const list=data?.data?.results||data?.results||data?.data||data||[]; setRows(list);setState(list.length?'ready':'empty')}).catch(()=>active&&setState('error'));return()=>{active=false}},[filters])
  return <div className="page calendar-page" dir="rtl">
    <header className="product-page-title"><div><small>ECONOMIC CALENDAR</small><h1>اخبار روزانه و تقویم اقتصادی</h1><p>رویدادهای اثرگذار بازار بر اساس منطقه زمانی دستگاه شما</p></div><ProductIcon name="news" size={34}/></header>
    <FinancialNewsFeed/>
    <section className="calendar-filters"><label>تاریخ<input type="date" value={filters.date} onChange={e=>setFilters({...filters,date:e.target.value})}/></label><label>ارز<select value={filters.currency} onChange={e=>setFilters({...filters,currency:e.target.value})}><option value="">همه ارزها</option>{['USD','EUR','GBP','JPY','CAD','AUD'].map(x=><option key={x}>{x}</option>)}</select></label><label>اهمیت<select value={filters.impact} onChange={e=>setFilters({...filters,impact:e.target.value})}><option value="">همه</option><option value="high">زیاد</option><option value="medium">متوسط</option><option value="low">کم</option></select></label></section>
    <section className="economic-table">{state==='loading'?<div className="widget-state"><i className="spinner"/></div>:state==='error'?<div className="widget-state error"><ProductIcon name="alert"/><div><b>تقویم اقتصادی در دسترس نیست</b><span>منبع مجاز داده باید در بک‌اند تنظیم شود.</span></div></div>:state==='empty'?<div className="widget-state"><b>برای این فیلتر رویدادی وجود ندارد.</b></div>:<><header><span>زمان</span><span>ارز</span><span>اهمیت</span><span>رویداد</span><span>واقعی</span><span>پیش‌بینی</span><span>قبلی</span></header>{rows.map(row=><article key={row.id}><time>{new Date(row.datetime).toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'})}</time><b>{row.currency}</b><i className={`impact ${row.impact}`}>{row.impact_display||row.impact}</i><strong>{row.title}</strong><span>{row.actual??'—'}</span><span>{row.forecast??'—'}</span><span>{row.previous??'—'}</span></article>)}</>}</section>
  </div>
}
