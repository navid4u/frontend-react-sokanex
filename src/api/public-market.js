const timedFetch = async (url, timeout = 9000) => {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), timeout)
  try {
    const response = await fetch(url, { signal: controller.signal, headers: { Accept: 'application/json' } })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    return await response.json()
  } finally { window.clearTimeout(timer) }
}

const gatewayUrls = (url) => [
  url,
  `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
  `https://corsproxy.io/?url=${encodeURIComponent(url)}`,
]

const fetchFirst = async (url, parser = 'json') => {
  let lastError
  for (const candidate of gatewayUrls(url)) {
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 9000)
    try {
      const response = await fetch(candidate, { signal:controller.signal, headers:{ Accept:parser === 'json' ? 'application/json' : 'application/xml,text/xml,*/*' } })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      return parser === 'json' ? response.json() : response.text()
    } catch (error) { lastError = error }
    finally { window.clearTimeout(timer) }
  }
  throw lastError || new Error('All gateways failed')
}

const publicAsset = async (symbol, id, name) => {
  let data
  try { data = await fetchFirst(`https://api.gold-api.com/price/${symbol}`) }
  catch (error) {
    if (!['BTC','ETH'].includes(symbol)) throw error
    const coinbase = await fetchFirst(`https://api.coinbase.com/v2/prices/${symbol}-USD/spot`)
    data = { price:coinbase?.data?.amount, updated_at:new Date().toISOString() }
  }
  const price = Number(data.price ?? data.ask ?? data.value)
  if (!Number.isFinite(price)) throw new Error(`No price for ${symbol}`)
  return { symbol:id, name, price, unit:'دلار', change_percent:Number(data.ch ?? data.change_percent ?? 0), updated_at:data.updatedAt || data.updated_at || new Date().toISOString(), source:'Gold API' }
}

export async function publicMarketQuotes() {
  const tgju = fetchFirst('https://call5.tgju.org/ajax.json').then((data) => {
    const current = data?.current || {}
    const map = [
      ['price_dollar_rl','usd-irr','دلار'], ['geram18','gold-18k','طلای ۱۸ عیار'],
      ['sekee','coin-emami','سکه امامی'], ['nim','half-coin','نیم‌سکه'],
    ]
    return map.map(([key,symbol,name]) => {
      const item = current[key]
      if (!item?.p) return null
      return { symbol, name, price:Number(String(item.p).replaceAll(',','')) / 10, unit:'تومان', change_percent:Number(item.dp || 0), updated_at:item.ts || new Date().toISOString(), source:'TGJU' }
    }).filter(Boolean)
  })
  const results = await Promise.allSettled([
    tgju,
    publicAsset('XAU', 'xau-usd', 'اونس جهانی طلا'),
    publicAsset('BTC', 'btc-usd', 'بیت‌کوین'),
    publicAsset('ETH', 'eth-usd', 'اتریوم'),
  ])
  const quotes = results.filter((item) => item.status === 'fulfilled').flatMap((item) => item.value)
  if (!quotes.length) throw new Error('Public market providers unavailable')
  return quotes
}

const feeds = [
  { url:'https://www.ghadirinews.ir/rss/?type=coins_gold', language:'fa', source:'قدیری نیوز' },
  { url:'https://www.ghadirinews.ir/rss/?type=capital', language:'fa', source:'قدیری نیوز' },
  { url:'https://www.cnbc.com/id/100003114/device/rss/rss.html', language:'en', source:'CNBC' },
  { url:'https://feeds.bbci.co.uk/news/business/rss.xml', language:'en', source:'BBC Business' },
]

const readFeed = async (feed) => {
  try {
    const query = new URLSearchParams({ rss_url:feed.url, count:'8' })
    const data = await timedFetch(`https://api.rss2json.com/v1/api.json?${query}`, 9000)
    if (data.status && data.status !== 'ok') throw new Error(data.message || 'RSS unavailable')
    return (data.items || []).map((item) => ({ id:item.guid || item.link, title:item.title, summary:item.description || item.content || '', url:item.link, published_at:item.pubDate, source_name:data.feed?.title || feed.source, language:feed.language }))
  } catch {
    const xml = await fetchFirst(feed.url, 'text')
    const document = new DOMParser().parseFromString(xml, 'text/xml')
    if (document.querySelector('parsererror')) throw new Error('Invalid RSS')
    const channelTitle = document.querySelector('channel>title,feed>title')?.textContent?.trim()
    return [...document.querySelectorAll('item,entry')].slice(0,8).map((item) => {
      const linkNode = item.querySelector('link')
      const link = linkNode?.getAttribute('href') || linkNode?.textContent?.trim()
      return { id:item.querySelector('guid,id')?.textContent?.trim() || link, title:item.querySelector('title')?.textContent?.trim(), summary:item.querySelector('description,summary,content')?.textContent?.trim() || '', url:link, published_at:item.querySelector('pubDate,published,updated')?.textContent?.trim(), source_name:channelTitle || feed.source, language:feed.language }
    })
  }
}

export async function publicFinancialNews() {
  const results = await Promise.allSettled(feeds.map(readFeed))
  const seen = new Set()
  const items = results.flatMap((result) => result.status === 'fulfilled' ? result.value : [])
    .filter((item) => item.title && item.url && !seen.has(item.url) && seen.add(item.url))
    .sort((a,b) => new Date(b.published_at || 0) - new Date(a.published_at || 0))
  if (!items.length) throw new Error('Public RSS providers unavailable')
  return items
}
