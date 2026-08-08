import { useCallback, useEffect, useMemo, useState } from 'react'
import productApi from '../api/product.api'
import { publicMarketQuotes } from '../api/public-market'
import ProductIcon from './ProductIcon'

const assets = [
  ['usd-irr', 'دلار'], ['gold-18k', 'طلای ۱۸ عیار'], ['half-coin', 'نیم‌سکه'],
  ['coin-emami', 'سکه امامی'], ['xau-usd', 'اونس جهانی طلا'], ['btc-usd', 'بیت‌کوین'],
  ['eth-usd', 'اتریوم'], ['tedpix', 'شاخص بورس'],
]
const aliases = { usd:'usd-irr',usd_irr:'usd-irr',dollar:'usd-irr',gold:'gold-18k',gold_18k:'gold-18k',geram18:'gold-18k',half_coin:'half-coin',nim:'half-coin',coin:'coin-emami',emami:'coin-emami',coin_emami:'coin-emami',car:'car-index',car_index:'car-index',tedpix:'tedpix',stock_index:'tedpix' }
const unwrap = (data) => {
  const raw = data?.data?.results || data?.data?.quotes || data?.quotes || data?.results || data?.data || data || []
  const rows = Array.isArray(raw) ? raw : Object.entries(raw).filter(([,value]) => value && typeof value === 'object').map(([symbol,value]) => ({ symbol, ...value }))
  return rows.map((item) => { const rawSymbol=String(item.symbol||item.key||item.code||'').toLowerCase(); return { ...item, symbol:aliases[rawSymbol]||rawSymbol, price:item.price??item.value??item.current??item.sell, change_percent:item.change_percent??item.percent??item.changePercent??0, updated_at:item.updated_at??item.timestamp } })
}

export default function LivePriceWidget() {
  const [selected, setSelected] = useState(() => JSON.parse(localStorage.getItem('sokanex-market-favorites') || 'null') || assets.map(([id]) => id))
  const cached = (() => { try { return JSON.parse(localStorage.getItem('sokanex-market-cache') || 'null') } catch { return null } })()
  const [quotes, setQuotes] = useState(cached?.quotes || []); const [state, setState] = useState(cached?.quotes?.length ? 'stale' : 'loading'); const [updatedAt, setUpdatedAt] = useState(cached?.updatedAt || ''); const [editing, setEditing] = useState(false)
  const load = useCallback(async () => {
    setState('loading')
    const [privateResult, publicResult] = await Promise.allSettled([
      productApi.marketQuotes().then(({ data }) => unwrap(data)), publicMarketQuotes(),
    ])
    const privateRows = privateResult.status === 'fulfilled' ? privateResult.value : []
    const publicRows = publicResult.status === 'fulfilled' ? publicResult.value : []
    const merged = [...privateRows, ...publicRows].filter((item,index,rows) => rows.findIndex((row) => row.symbol === item.symbol) === index)
    if (merged.length) { const time=merged.find((item)=>item.updated_at)?.updated_at || new Date().toISOString(); setQuotes(merged);setUpdatedAt(time);setState(privateRows.length?'ready':'public');localStorage.setItem('sokanex-market-cache',JSON.stringify({quotes:merged,updatedAt:time})) }
    else setState(quotes.length ? 'stale' : 'error')
  }, [selected])
  useEffect(() => { localStorage.setItem('sokanex-market-favorites', JSON.stringify(selected)); load(); const timer = window.setInterval(load, 60000); return () => window.clearInterval(timer) }, [load, selected])
  const rows = useMemo(() => {
    const ids = state === 'public' ? [...new Set([...selected, ...quotes.map((item) => item.symbol)])] : selected
    return ids.map((id) => quotes.find((item) => item.symbol === id || item.id === id) || { symbol:id, name:assets.find(([key]) => key === id)?.[1] })
  }, [quotes, selected, state])
  const toggle = (id) => setSelected((current) => current.includes(id) ? (current.length > 1 ? current.filter((key) => key !== id) : current) : [...current, id])
  return <section className="live-price-widget" aria-busy={state === 'loading'}>
    <header><div><small>LIVE PRICES</small><h2>قیمت‌های لحظه‌ای منتخب</h2><p>فهرست بازار را متناسب با نیاز خودت بچین.</p></div><div className="price-actions"><button onClick={load} aria-label="به‌روزرسانی"><ProductIcon name="refresh" size={19}/></button><button onClick={() => setEditing(!editing)}>{editing ? 'تمام' : 'شخصی‌سازی'}</button></div></header>
    {editing && <div className="asset-picker">{assets.map(([id,label]) => <button className={selected.includes(id) ? 'active' : ''} onClick={() => toggle(id)} key={id}><span>{selected.includes(id) ? '✓' : '+'}</span>{label}</button>)}</div>}
    {state === 'loading' && !quotes.length ? <div className="widget-state"><i className="spinner"/><span>در حال دریافت قیمت‌های تازه</span></div> : <>{state === 'error' && <div className="market-inline-warning"><ProductIcon name="alert" size={18}/><span>هیچ‌یک از منابع بازار پاسخ ندادند و داده ذخیره‌شده‌ای وجود ندارد.</span><button onClick={load}>تلاش دوباره</button></div>}{state === 'public' && <div className="market-inline-warning provider"><ProductIcon name="check" size={18}/><span>داده‌های جهانی زنده‌اند؛ قیمت‌های داخلی پس از پاسخ سرویس سوکانکس تکمیل می‌شوند.</span></div>}{state === 'stale' && <div className="market-inline-warning stale"><ProductIcon name="clock" size={18}/><span>آخرین داده ذخیره‌شده نمایش داده می‌شود؛ در حال تلاش برای به‌روزرسانی.</span></div>}<div className="price-grid">{rows.map((item) => { const change = Number(item.change_percent || 0); return <article className={item.price == null ? 'no-quote' : ''} key={item.symbol}><div><span>{item.name || assets.find(([id]) => id === item.symbol)?.[1] || item.symbol}</span><small>{item.unit || 'تومان'}</small></div><b>{item.price != null ? Number(item.price).toLocaleString('fa-IR') : '—'}</b><em className={change < 0 ? 'negative' : change > 0 ? 'positive' : ''}>{item.price == null ? 'داده در دسترس نیست' : change ? `${change > 0 ? '+' : ''}${change.toLocaleString('fa-IR')}٪` : 'بدون تغییر'}</em></article>})}</div></>}
    <footer><ProductIcon name="clock" size={16}/><span>آخرین به‌روزرسانی: {updatedAt ? new Date(updatedAt).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }) : '—'}</span><small>سوکانکس + منابع زنده جهانی</small></footer>
  </section>
}
