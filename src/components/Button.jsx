import { Icon } from './Icon.jsx'

export function Button({ icon, children, primary = false, className = '', ...props }) {
  return (
    <button aria-label={typeof children === "string" ? children : undefined} className={`btn ${primary ? 'btn-primary' : ''} ${className}`} {...props}>
      {icon ? <Icon name={icon} className="h-4 w-4" /> : null}
      {children}
    </button>
  )
}
