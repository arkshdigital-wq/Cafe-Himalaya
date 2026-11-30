'use client'

import Image from 'next/image'
import { useState, type KeyboardEvent } from 'react'
import { Reveal } from './reveal'

type MenuItem = { name: string; price: string }
type MenuCategory = {
  name: string
  description: string
  image: string
  imageAlt: string
  items: MenuItem[]
}

const menuCategories: MenuCategory[] = [
  {
    name: 'Signature Chai',
    description: 'Slow-simmered, warmly spiced, and made to be shared.',
    image: '/images/featured-cardamom-chai.jpg',
    imageAlt: 'A glass of golden cardamom chai beside green pods.',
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
    description: 'Comforting espresso classics, poured with care.',
    image: '/images/featured-latte.jpg',
    imageAlt: 'A freshly poured latte with a heart of foam art.',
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
    description: 'A quiet cup, from bright breakfast tea to fragrant jasmine.',
    image: '/images/menu-tea-selection.png',
    imageAlt: 'A clear cup of amber tea served with loose tea leaves.',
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
    description: 'Espresso, milk, and ice for the warmer Dubai days.',
    image: '/images/menu-iced-coffee.png',
    imageAlt: 'A chilled Spanish latte in a glass with visible ice.',
    items: [
      { name: 'Iced Latte', price: '16' },
      { name: 'Iced Strawberry Latte', price: '18' },
      { name: 'Iced Spanish Latte', price: '20' },
      { name: 'Iced Mocha', price: '18' },
    ],
  },
  {
    name: 'Fresh Juices',
    description: 'Freshly pressed fruit, bright and full of colour.',
    image: '/images/menu-fresh-juices.png',
    imageAlt: 'Fresh orange, watermelon, and mango juices with fruit.',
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
    description: 'Fruit-forward blends for a little lift or a slower moment.',
    image: '/images/featured-banana-smoothie.webp',
    imageAlt: 'A creamy banana smoothie topped with peanut butter.',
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
    description: 'Thick, chilled favourites for an indulgent treat.',
    image: '/images/menu-milkshakes.png',
    imageAlt: 'A chocolate milkshake in a tall glass on a café table.',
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
    description: 'Something savoury for the table, best enjoyed together.',
    image: '/images/snacks.png',
    imageAlt: 'Samosas and bun maska served at a warmly lit café table.',
    items: [
      { name: 'Bun Maska', price: '9' },
      { name: 'Punjabi Samosa', price: '7' },
      { name: 'Chips Oman Paratha', price: '15' },
      { name: 'Keema Pav', price: '22' },
    ],
  },
]

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(0)
  const category = menuCategories[activeCategory]

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    let nextIndex = activeCategory

    if (event.key === 'ArrowRight') nextIndex = (activeCategory + 1) % menuCategories.length
    else if (event.key === 'ArrowLeft') nextIndex = (activeCategory - 1 + menuCategories.length) % menuCategories.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = menuCategories.length - 1
    else return

    event.preventDefault()
    setActiveCategory(nextIndex)
    const nextTab = document.getElementById(`menu-category-tab-${nextIndex}`)
    nextTab?.focus({ preventScroll: true })
    nextTab?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
  }

  return (
    <section
      id="menu"
      aria-labelledby="menu-title"
      className="menu-paper-texture relative isolate bg-foreground py-20 text-background md:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-8 border-b border-background/20 pb-10 lg:grid-cols-[1fr_auto] lg:items-end">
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
          <Reveal delay={200} className="max-w-sm text-sm leading-6 text-background/60 lg:text-right">
            Chai and coffee classics, fresh juices, comforting shakes, and snacks for the table.
          </Reveal>
        </div>

        <div
          role="tablist"
          aria-label="Menu categories"
          aria-orientation="horizontal"
          className="mt-9 flex gap-2 overflow-x-auto pb-3 scrollbar-none"
        >
          {menuCategories.map((item, index) => (
            <button
              key={item.name}
              id={`menu-category-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={activeCategory === index}
              aria-controls="menu-category-panel"
              tabIndex={activeCategory === index ? 0 : -1}
              onClick={() => setActiveCategory(index)}
              onKeyDown={handleTabKeyDown}
              className={`min-h-11 shrink-0 border px-4 text-xs uppercase tracking-[0.14em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                activeCategory === index
                  ? 'border-background bg-background text-foreground'
                  : 'border-background/25 text-background/70 hover:border-background/60 hover:text-background'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div
          key={category.name}
          id="menu-category-panel"
          role="tabpanel"
          aria-labelledby={`menu-category-tab-${activeCategory}`}
          tabIndex={0}
          className="menu-panel-enter mt-4 grid overflow-hidden border border-background/15 bg-background/[0.035] md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]"
        >
          <figure className="group relative aspect-[4/3] min-h-64 overflow-hidden bg-background/10 md:aspect-auto md:min-h-[34rem]">
            <Image
              src={category.image}
              alt={category.imageAlt}
              fill
              sizes="(max-width: 767px) 100vw, 45vw"
              className="object-cover transition-[transform,filter] duration-700 ease-out group-hover:scale-[1.07] group-hover:saturate-[1.12]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/75 via-foreground/5 to-transparent" aria-hidden="true" />
            <figcaption className="absolute inset-x-0 bottom-0 p-6 text-background sm:p-8">
              <span className="text-[10px] uppercase tracking-[0.24em] text-background/75">
                {String(activeCategory + 1).padStart(2, '0')} / {String(menuCategories.length).padStart(2, '0')}
              </span>
              <p className="mt-2 font-serif text-3xl sm:text-4xl">{category.name}</p>
            </figcaption>
          </figure>

          <div className="flex flex-col px-5 py-6 sm:px-8 sm:py-8 md:px-10 md:py-10">
            <div className="mb-5 border-b border-background/15 pb-5">
              <p className="text-[10px] uppercase tracking-[0.22em] text-background/55">From our menu</p>
              <p className="mt-2 max-w-md text-sm leading-6 text-background/75">{category.description}</p>
            </div>
            <ul aria-label={category.name} className="grid content-start gap-x-8 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
              {category.items.map((item) => (
                <li key={`${category.name}-${item.name}`} className="group/item flex min-w-0 items-baseline gap-2 border-b border-background/10 py-3 transition-colors duration-300 hover:border-accent/50 sm:gap-3">
                  <span className="min-w-0 transition-colors duration-300 group-hover/item:text-accent text-sm sm:text-base">{item.name}</span>
                  <span aria-hidden="true" className="mb-1 min-w-3 flex-1 border-b border-dotted border-background/30 transition-colors duration-300 group-hover/item:border-accent/70" />
                  <span className="shrink-0 tabular-nums text-sm sm:text-base">
                    <span className="text-[9px] uppercase tracking-[0.15em] text-background/50">AED</span>{' '}
                    {item.price}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-8 text-[10px] uppercase tracking-[0.17em] text-background/45">
              Made fresh, served warm
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
