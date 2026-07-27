function PageHeader({ eyebrow, title, description, action }) {
  return (
    <section className="page-title">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p className="muted">{description}</p>}
      </div>
      {action}
    </section>
  )
}

export default PageHeader
