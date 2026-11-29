import { Reveal } from './reveal'

type MenuItem = { name: string; price: string }
type MenuCategory = { name: string; items: MenuItem[] }

const menuCategories: MenuCategory[] = [
  {
    name: 'Signature Chai',
    items: [
      { name: 'Karak Chai', price: '1' },
      { name: 'Himalayan Special Chai', price: '3' },
      { name: 'Fresh Milk', price: '3' },
      { name: 'Matka Chai', price: '5' },
      { name: 'Classic Karak', price: '6' },
      { name: 'Zafrani', price: '12' },
      { name: 'Adrak Masala', price: '8' },
      { name: 'Kashmiri Noon', price: '14' },
    ],
  },
  {
    name: 'Hot Coffee',
    items: [
      { name: 'Espresso', price: '10' },
      { name: 'Double Espresso', price: '12' },
      { name: 'Macchiato', price: '14' },
      { name: 'Cappuccino', price: '16' },
      { name: 'Latte', price: '14' },
      { name: 'Strawberry Latte', price: '18' },
      { name: 'Spanish Latte', price: '18' },
      { name: 'Flat White', price: '12' },
      { name: 'Ristretto', price: '8' },
      { name: 'Americano Single', price: '12' },
      { name: 'Americano Double', price: '14' },
      { name: 'Café Mocha', price: '18' },
    ],
  },
  {
    name: 'Tea Selection',
    items: [
      { name: 'English Breakfast Tea', price: '12' },
      { name: 'Green Tea', price: '10' },
      { name: 'Earl Grey Tea', price: '16' },
      { name: 'Chamomile Tea', price: '16' },
      { name: 'Jasmine Tea', price: '16' },
      { name: 'Peach Iced Tea', price: '12' },
      { name: 'Lemon Iced Tea', price: '12' },
    ],
  },
  {
    name: 'Iced Coffee',
    items: [
      { name: 'Iced Latte', price: '16' },
      { name: 'Iced Strawberry Latte', price: '18' },
      { name: 'Iced Spanish Latte', price: '20' },
      { name: 'Iced Mocha', price: '18' },
    ],
  },
  {
    name: 'Fresh Juices',
    items: [
      { name: 'Orange', price: '12' },
      { name: 'Watermelon', price: '12' },
      { name: 'Apple', price: '12' },
      { name: 'Mango', price: '15' },
      { name: 'Lemon', price: '10' },
      { name: 'Carrot', price: '12' },
      { name: 'Orange Carrot', price: '15' },
      { name: 'Apple Carrot', price: '15' },
      { name: 'Beetroot Carrot', price: '15' },
    ],
  },
  {
    name: 'Signature Juices & Smoothies',
    items: [
      { name: 'Good Mood', price: '20' },
      { name: 'Calm Down Smoothie', price: '20' },
      { name: 'Mango Smoothie', price: '18' },
      { name: 'Banana Smoothie', price: '15' },
      { name: 'Avocado Smoothie', price: '18' },
    ],
  },
  {
    name: 'Milk Shakes',
    items: [
      { name: 'Chocolate', price: '12' },
      { name: 'Vanilla', price: '14' },
      { name: 'Oreo', price: '16' },
      { name: 'Banana', price: '12' },
      { name: 'Strawberry', price: '14' },
    ],
  },
  {
    name: 'Bites',
    items: [
      { name: 'Bun Maska', price: '9' },
      { name: 'Punjabi Samosa', price: '7' },
      { name: 'Chips Oman Paratha', price: '15' },
      { name: 'Keema Pav', price: '22' },
    ],
  },
]

export function MenuSection() {
  return (
    <section
      id="menu"
      aria-labelledby="menu-title"
      className="menu-paper-texture relative isolate bg-foreground py-20 text-background md:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-8 border-b border-background/20 pb-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <Reveal className="text-[11px] uppercase tracking-[0.25em] text-background/60">
              <span className="text-accent">§ 01</span> — The Menu
            </Reveal>
            <Reveal delay={100}>
              <h2 id="menu-title" className="mt-5 font-serif text-5xl leading-none tracking-tight sm:text-6xl md:text-7xl">
                Good things,
                <br />
                <em className="text-accent">made to share.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200} className="max-w-sm text-sm leading-6 text-background/60 md:text-right">
            Chai and coffee classics, fresh juices, comforting shakes, and snacks for the table.
          </Reveal>
        </div>

        <div className="mt-10 grid gap-x-10 gap-y-9 md:grid-cols-2 md:gap-y-12">
          {menuCategories.map((category, index) => (
            <Reveal key={category.name} delay={Math.min(index * 45, 225)}>
              <section aria-labelledby={`menu-category-${index}`} className="border-t border-background/20 pt-4">
                <div className="mb-3 flex items-baseline justify-between gap-4">
                  <h3 id={`menu-category-${index}`} className="font-serif text-2xl leading-tight sm:text-3xl">
                    {category.name}
                  </h3>
                  <span aria-hidden="true" className="text-[10px] tabular-nums tracking-[0.2em] text-accent/80">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <ul>
                  {category.items.map((item) => (
                    <li key={`${category.name}-${item.name}`} className="flex min-w-0 items-baseline gap-2 border-b border-background/10 py-2.5 sm:gap-3">
                      <span className="min-w-0 text-sm sm:text-base">{item.name}</span>
                      <span aria-hidden="true" className="mb-1 min-w-3 flex-1 border-b border-dotted border-background/30" />
                      <span className="shrink-0 tabular-nums text-sm sm:text-base">
                        <span className="text-[9px] uppercase tracking-[0.15em] text-background/50">AED</span>{' '}
                        {item.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
