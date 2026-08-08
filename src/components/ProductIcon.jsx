const paths = {
  academy: 'M3 8.5 12 4l9 4.5L12 13 3 8.5Zm3 2.2v5.2c3.4 2.8 8.6 2.8 12 0v-5.2M21 9v6',
  signal: 'M4 17l5-5 4 4 7-8M15 8h5v5', live: 'M8 8a6 6 0 0 0 0 8M5 5a10 10 0 0 0 0 14M16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14M12 10v4',
  news: 'M5 4h14v16H5zM8 8h8M8 12h8M8 16h5', chart: 'M4 19V9M10 19V5M16 19v-7M22 19H2',
  support: 'M4 13a8 8 0 0 1 16 0v5h-4v-6h4M4 12v6h4v-6H4M12 21h4', broker: 'M4 20V9l8-5 8 5v11M8 20v-7h8v7',
  wallet: 'M4 7h16v13H4zM4 7l3-3h10l3 3M15 12h6v4h-6', refresh: 'M20 6v5h-5M4 18v-5h5M6 9a7 7 0 0 1 12-2l2 4M18 15a7 7 0 0 1-12 2l-2-4',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 5v5l3 2', plus: 'M12 5v14M5 12h14', close: 'm6 6 12 12M18 6 6 18',
  check: 'm5 12 4 4L19 6', alert: 'M12 4 3 20h18L12 4Zm0 6v4m0 3h.01', play: 'M8 5v14l11-7L8 5Z', lock: 'M6 10h12v10H6zM8 10V8a4 4 0 0 1 8 0v2',
  menu: 'M4 7h16M4 12h16M4 17h16', bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4',
  history: 'M4 12a8 8 0 1 0 2.3-5.7L4 8M4 4v4h4M12 8v5l3 2', cards: 'M4 7h16v12H4zM7 4h13v12M4 11h16', exchange: 'M7 7h12l-3-3M17 17H5l3 3',
  settings: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm8 3 2-1-2-4-2 .5-1.5-1L16 4l-4-2-4 2 .5 2.5-1 1.5L5 7l-2 4 2 1v2l-2 1 2 4 2-.5 1.5 1L8 22h4l1-2 2-.5 2 1.5 3-2-.5-2 1-1.5 2-.5v-4l-2-1v-2Z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21a8 8 0 0 1 16 0', phone: 'M7 3h3l1 5-2 1c1 3 3 5 6 6l1-2 5 1v3c0 2-2 4-4 4C9 20 4 15 3 7c0-2 2-4 4-4Z', key: 'M15 7a5 5 0 1 1-4 8L3 23v-4l3-3h3l2-2',
  crown: 'm3 7 4 4 5-7 5 7 4-4-2 11H5L3 7Zm3 12h12', shield: 'M12 3 4 6v6c0 5 3 8 8 10 5-2 8-5 8-10V6l-8-3Zm-3 9 2 2 4-5',
  spark: 'm12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Zm6 12 .8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8L18 15Z', question: 'M9.5 9a2.6 2.6 0 1 1 4 2.2c-1 .7-1.5 1.2-1.5 2.3M12 18h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18',
}
export default function ProductIcon({ name, size = 24 }) {
  return <svg className="product-icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name] || paths.chart} /></svg>
}
