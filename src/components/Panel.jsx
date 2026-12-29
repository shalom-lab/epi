export function Panel({ className = '', children, ...props }) {
  return (
    <section className={`panel ${className}`} {...props}>
      {children}
    </section>
  )
}

export function PanelHead({ title, extra }) {
  return (
    <div className="panel-head">
      <h2>{title}</h2>
      {extra}
    </div>
  )
}
