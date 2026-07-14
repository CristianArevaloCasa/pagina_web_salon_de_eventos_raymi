import Icon from './Icon'

export default function IconBadge({ name, className = '', iconClassName = 'h-6 w-6', stroke }) {
  return (
    <span className={`flex items-center justify-center bg-gold/15 text-gold ${className}`}>
      <Icon name={name} className={iconClassName} stroke={stroke} />
    </span>
  )
}
