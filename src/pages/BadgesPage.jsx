import { useEffect,useState } from 'react'
import accountsApi from '../api/accounts.api'
import { collectionOf } from '../hooks/useRemoteList'
import { mediaUrl } from '../api/helpers'
import { formatDateTime } from '../utils/formatters'
export default function BadgesPage(){const [items,setItems]=useState([]),[error,setError]=useState('');useEffect(()=>{accountsApi.myBadges().then(({data})=>setItems(collectionOf(data))).catch(e=>setError(e?.response?.data?.detail||'نشان‌ها دریافت نشدند.'))},[]);return <div className="page badges-page" dir="rtl"><header className="neo-page-head"><div><small>ACHIEVEMENTS</small><h1>نشان‌ها و دستاوردها</h1><p>مسیر رشد و دستاوردهای حرفه‌ای شما در سوکانکس.</p></div><span>♛</span></header>{error?<div className="empty-state">{error}</div>:<div className="badge-showcase">{items.map(item=><article style={{'--badge-color':item.badge?.color||'#8c54e8'}} key={item.id}>{item.badge?.icon?<img src={mediaUrl(item.badge.icon)} alt=""/>:<span>◆</span>}<small>دریافت‌شده</small><h2>{item.badge?.name}</h2><p>{item.badge?.description}</p>{item.note&&<blockquote>{item.note}</blockquote>}<time>{formatDateTime(item.awarded_at)}</time></article>)}</div>}</div>}
