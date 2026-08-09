export default function ServiceRow({ service, active, onActivate }) {
  return (
    <button
      type="button"
      className="grid w-full grid-cols-[auto_1fr] items-baseline gap-6 border-b border-[var(--line)] py-6 text-left"
      data-cursor="link"
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
      aria-pressed={active}
    >
      <span className="type-meta text-[var(--text-dim)]">{service.index}</span>
      <div>
        <h2 className={`type-h2 transition-transform duration-300 ${active ? 'translate-x-2' : ''}`}>
          {service.title}
        </h2>
        <p className="type-body mt-3 max-w-[48ch] text-[var(--text-muted)]">{service.summary}</p>
      </div>
    </button>
  )
}
