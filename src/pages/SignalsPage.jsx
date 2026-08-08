import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import signalsApi from '../api/signals.api'
import useRemoteList from '../hooks/useRemoteList'
import { marketLabels, signalStatusInfo } from '../utils/signals'
import { mediaUrl } from '../api/helpers'

export default function SignalsPage() {
  const { items, loading, error } = useRemoteList(() => signalsApi.list(), [])
  const [market, setMarket] = useState('')
  const filters = useMemo(() => [['', 'همه'], ...[...new Set(items.map((item) => item.market).filter(Boolean))].map((value) => [value, marketLabels[value] || value])], [items])
  const visible = useMemo(() => market ? items.filter((item) => String(item.market) === String(market)) : items, [items, market])
  const summary = useMemo(() => ['active','successful','failed','cancelled'].map((key) => [key, items.filter((item) => item.status === key).length]), [items])
  return <div className="page neo-signals" dir="rtl">
    <header className="neo-page-head compact signal-page-heading"><div><small>SIGNAL LIST</small><h1>سیگنال‌ها</h1></div></header>
    <Link className="vip-channel-pin" to="/signals/vip"><span>VIP</span><div><b>کانال VIP سیگنال</b><small>آپدیت لحظه‌ای و مدیریت ریسک سیگنال‌ها</small></div><strong>ورود به کانال ←</strong></Link>
    <section className="signal-summary">{summary.map(([key,count]) => <article className={key} key={key}><span>{signalStatusInfo(key).label}</span><b>{count.toLocaleString('fa-IR')}</b></article>)}</section>
    <nav className="signal-filter-tabs">{filters.map(([key, label]) => <button className={market === key ? 'active' : ''} onClick={() => setMarket(key)} key={key}>{label}</button>)}</nav>
    <section className="neo-signal-list">{loading ? <div className="loading-state"/> : error ? <p className="empty">{error}</p> : visible.length === 0 ? <p className="empty">سیگنالی برای نمایش وجود ندارد.</p> : visible.map((item) => {
      const status = signalStatusInfo(item.status)
      const positive = item.direction === 'buy'
      return <Link to={`/signals/${item.id}`} className="neo-signal-card" key={item.id}>
        {mediaUrl(item.image || item.thumbnail) && <img className="neo-signal-thumb" src={mediaUrl(item.image || item.thumbnail)} alt={item.title || item.symbol} loading="lazy" />}
        <div className="neo-signal-card-body">
        <header><div><span className="asset-dot">{item.symbol?.[0] || 'S'}</span><b>{item.symbol}</b></div><em className={positive ? 'positive' : 'negative'}>{positive ? 'خرید' : 'فروش'}</em><small>{status.label}</small></header>
        <div className="signal-quote"><strong>{item.entry_price || '—'}</strong><span className={positive ? 'positive' : 'negative'}>{positive ? '▲' : '▼'} {item.change_percent || '0.00'}%</span></div>
        <footer><span>TP <b>{item.take_profit || '—'}</b></span><span>SL <b>{item.stop_loss || '—'}</b></span><i><b/><b/><b/><b/><b/></i></footer>
        <p>{item.title} · {marketLabels[item.market] || item.market}</p>
        </div>
      </Link>
    })}</section>
  </div>
}
