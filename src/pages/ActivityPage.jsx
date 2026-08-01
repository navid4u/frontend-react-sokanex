import { useEffect, useState } from 'react'
import activityApi from '../api/activity.api'
import { collectionOf } from '../hooks/useRemoteList'
import { formatDateTime } from '../utils/formatters'

const activityMeta = {
  LOGIN: ['ورود به حساب', '↪'], LOGOUT: ['خروج از حساب', '↩'], REGISTER: ['ساخت حساب', '✦'],
  PROFILE_UPDATE: ['ویرایش پروفایل', '◇'], ARTICLE_VIEW: ['مطالعه مقاله', '▤'], VIDEO_VIEW: ['مشاهده ویدئو', '▷'],
  LIVE_JOIN: ['شرکت در لایو', '◉'], COURSE_ENROLL: ['ثبت‌نام آکادمی', '▣'], SESSION_VIEW: ['یادگیری جلسه', '◫'],
}
export default function ActivityPage() {
  const [items,setItems]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState('')
  useEffect(()=>{activityApi.recent().then(({data})=>setItems(collectionOf(data).slice(0,25))).catch(e=>setError(e?.response?.data?.detail||'فعالیت‌ها دریافت نشدند.')).finally(()=>setLoading(false))},[])
  return <div className="page activity-page" dir="rtl"><header className="neo-page-head"><div><small>RECENT ACTIVITY</small><h1>ردپای فعالیت‌های شما</h1><p>۲۵ رویداد اخیر حساب، مرتب‌شده بر اساس زمان.</p></div><span>⌁</span></header>
    {loading?<div className="activity-skeleton"><i/><i/><i/></div>:error?<div className="empty-state">{error}</div>:<section className="activity-timeline">{items.map(item=>{const meta=activityMeta[item.activity_type]||[item.title||'فعالیت حساب','•'];return <article key={item.id}><span>{meta[1]}</span><div><small>{meta[0]}</small><h2>{item.title||meta[0]}</h2>{item.description&&<p>{item.description}</p>}<time>{formatDateTime(item.created_at)}</time></div>{item.target_url&&<a href={item.target_url}>مشاهده ←</a>}</article>})}</section>}
  </div>
}
