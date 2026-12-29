import logo from '../../logo.svg'

export function BrandMark({ className = 'h-10 w-10' }) {
  return <img className={`brand-mark shrink-0 ${className}`} src={logo} alt="" />
}
