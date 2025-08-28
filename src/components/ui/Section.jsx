function Section({ title, children, className = '' }) {
  return (
    <section className={className}>
      {title ? <h2 className="section-title">{title}</h2> : null}
      {children}
    </section>
  )
}

export default Section


