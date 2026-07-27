import PageHeader from './PageHeader'

export default function FeaturePage({ title, description, children, action }) {
  return <div className="page"><PageHeader title={title} description={description} action={action} /><section className="card" style={{ padding: 22 }}>{children}</section></div>
}
