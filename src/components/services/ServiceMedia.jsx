export default function ServiceMedia({ service }) {
  if (!service) return null

  return (
    <div className="relative min-h-[320px] overflow-hidden bg-[var(--bg-soft)] lg:min-h-[70vh] lg:sticky lg:top-[calc(var(--header-h)+1rem)]">
      {service.mediaVideo ? (
        <video
          key={service.id}
          className="h-full w-full object-cover"
          src={service.mediaVideo}
          poster={service.media}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
        />
      ) : (
        <img src={service.media} alt="" className="h-full w-full object-cover" />
      )}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-6 md:p-8">
        <p className="type-body max-w-[40ch]">{service.detail}</p>
      </div>
    </div>
  )
}
