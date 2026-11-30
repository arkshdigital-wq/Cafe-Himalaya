const words = ['Cardamom', 'Bun Maska', 'Samosa', 'Zafrani', 'Ginger']

export function Marquee() {
  const items = [...words, ...words]
  return (
    <div className="overflow-hidden border-y border-accent-foreground/25 bg-accent py-2 text-accent-foreground" aria-hidden="true">
      <div className="animate-marquee flex w-max items-center">
        {items.map((word, i) => (
          <span key={i} className="flex items-center font-sans text-sm font-medium tracking-wide md:text-lg">
            <span className="inline-block px-4">{word}</span>
            <span className="size-1.5 rounded-full bg-accent-foreground/70" />
          </span>
        ))}
      </div>
    </div>
  )
}
