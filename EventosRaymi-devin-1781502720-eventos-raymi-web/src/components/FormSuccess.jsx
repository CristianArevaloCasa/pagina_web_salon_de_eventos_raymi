import IconBadge from './IconBadge'

export default function FormSuccess({ title, message, className = 'bg-cream' }) {
  return (
    <div className={`mt-8 rounded-xl border border-gold/40 p-8 text-center ${className}`}>
      <IconBadge name="check" className="mx-auto h-14 w-14 rounded-full" iconClassName="h-7 w-7" />
      <h3 className="mt-4 font-serif text-2xl font-bold text-navy">{title}</h3>
      <p className="mt-2 text-sm text-navy-700/70">{message}</p>
    </div>
  )
}
