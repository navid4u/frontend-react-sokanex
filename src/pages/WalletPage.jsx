import ProductIcon from '../components/ProductIcon'

const accounts = [['تومان','ریال','۹۸,۴۵۰,۰۰۰','wallet'],['USDT','Tether','۱,۲۳۴.۲۵','exchange']]
const shortcuts=[['تاریخچه','history'],['کارت‌های بانکی','cards'],['تبدیل ارز','exchange'],['تنظیمات','settings']]
export default function WalletPage(){return <div className="page neo-wallet" dir="rtl">
  <header className="neo-page-head compact"><button aria-label="منو"><ProductIcon name="menu"/></button><h1>کیف پول</h1><span><ProductIcon name="wallet"/></span></header>
  <section className="wallet-balance-card"><div><span><ProductIcon name="wallet" size={30}/></span><p>موجودی کل</p></div><h2>۹۸,۴۵۰,۰۰۰ <small>تومان</small></h2><p>≈ ۱,۲۳۴ USDT</p><div className="wallet-actions-disabled"><button disabled>↓ واریز</button><button disabled>↑ برداشت</button></div></section>
  <h2 className="wallet-section-title">حساب‌ها</h2><section className="wallet-account-list">{accounts.map(([name,sub,value,icon])=><article key={name}><span><ProductIcon name={icon}/></span><div><b>{name}</b><small>{sub}</small></div><strong>{value}</strong><i>✓</i></article>)}</section>
  <section className="wallet-shortcuts">{shortcuts.map(([item,icon])=><button disabled key={item}><span><ProductIcon name={icon}/></span>{item}</button>)}</section><div className="wallet-coming"><i/> این بخش به‌زودی راه‌اندازی خواهد شد</div>
</div>}
