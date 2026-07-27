import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import signalsApi from '../api/signals.api'
import useRemoteList from '../hooks/useRemoteList'
import { marketLabels, signalStatusInfo } from '../utils/signals'

const filters = [['', 'همه'], ['FOREX', 'فارکس'], ['CRYPTO', 'کریپتو'], ['STOCKS', 'سهام'], ['COMMODITY', 'کالاها']]

export default function SignalsPage() {
  const { items, loading, error } = useRemoteList(() => signalsApi.list(), [])
  const [market, setMarket] = useState('')
  const visible = useMemo(() => market ? items.filter((item) => item.market === market) : items, [items, market])
  return <div className="page neo-signals" dir="rtl">
    <header className="neo-page-head compact"><button aria-label="منو">☰</button><div><small>SIGNAL LIST</small><h1>سیگنال‌ها</h1></div><button aria-label="فیلتر">▽</button></header>
    <nav className="signal-filter-tabs">{filters.map(([key, label]) => <button className={market === key ? 'active' : ''} onClick={() => setMarket(key)} key={key}>{label}</button>)}</nav>
    <section className="neo-signal-list">{loading ? <div className="loading-state"/> : error ? <p className="empty">{error}</p> : visible.length === 0 ? <p className="empty">سیگنالی برای نمایش وجود ندارد.</p> : visible.map((item) => {
      const status = signalStatusInfo(item.status)
      const positive = item.direction === 'buy'
      return <Link to={`/signals/${item.id}`} className="neo-signal-card" key={item.id}>
        <header><div><span className="asset-dot">{item.symbol?.[0] || 'S'}</span><b>{item.symbol}</b></div><em className={positive ? 'positive' : 'negative'}>{positive ? 'خرید' : 'فروش'}</em><small>{status.label}</small></header>
        <div className="signal-quote"><strong>{item.entry_price || '—'}</strong><span className={positive ? 'positive' : 'negative'}>{positive ? '▲' : '▼'} {item.change_percent || '0.00'}%</span></div>
        <footer><span>TP <b>{item.take_profit || '—'}</b></span><span>SL <b>{item.stop_loss || '—'}</b></span><i><b/><b/><b/><b/><b/></i></footer>
        <p>{item.title} · {marketLabels[item.market] || item.market}</p>
      </Link>
    })}</section>
  </div>
}
