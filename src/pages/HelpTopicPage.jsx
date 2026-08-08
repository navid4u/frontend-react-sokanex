import { Link, Navigate, useParams } from 'react-router-dom'
import { helpTopics } from '../data/helpTopics'
import ProductIcon from '../components/ProductIcon'
const topicIcons={ 'getting-started':'spark',signals:'signal',academy:'academy','account-security':'shield',subscription:'crown',faq:'question' }

export default function HelpTopicPage() {
  const { topic } = useParams()
  const item = helpTopics.find((entry) => entry.slug === topic)
  if (!item) return <Navigate to="/help" replace />

  return <div className="page help-topic-page" dir="rtl">
    <header className="help-topic-hero">
      <Link to="/help" aria-label="بازگشت">→</Link>
      <span><ProductIcon name={topicIcons[item.slug]}/></span>
      <small>راهنمای سوکانکس</small>
      <h1>{item.title}</h1>
      <p>{item.intro}</p>
    </header>
    <main className="help-topic-sections">
      {item.sections.map((section, index) => <article key={section.title}>
        <b>{String(index + 1).padStart(2, '0')}</b>
        <div><h2>{section.title}</h2><p>{section.text}</p></div>
      </article>)}
    </main>
    <footer className="help-topic-footer">
      <div><strong>هنوز سؤال دارید؟</strong><p>پرسش خود را در فضای گفتگو مطرح کنید.</p></div>
      <Link to="/chat">ورود به گفتگوها</Link>
    </footer>
  </div>
}
