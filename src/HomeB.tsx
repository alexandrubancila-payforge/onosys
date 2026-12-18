import './home-b.css'
import { type ReactNode, useEffect, useRef, useState } from 'react'
import { DemoForm, Footer, Header, Icon, type IconName, Link, MenuCard, OrderCard, Page, Pin, ReadyCard, Ticket, step } from './site'

/* Home B, "bento". Built from the Figma copy 202:541 (1440 wide). Sample brand: Fennel & Fire. */

/* ---------- content ---------- */

const TRUSTED = ["Jefferson's", 'Mr. Hero', "Rudy's", "Dion's", "Giordano's", 'Pizza Ranch', 'Boston Pizza', 'Chop Stop']
const TRUSTED_FILES = [4, 0, 3, 6, 2, 1, 5, 7]

const FEATURES: [IconName, string, string][] = [
  ['plug', 'Flexible integration', 'Works with the major POS, loyalty, payment, gift card, CRM, delivery and marketplace providers.'],
  ['swap', 'Adaptive ordering', 'Web, mobile, app and call center. Guests and teams order the way that suits them.'],
  ['bag', 'Fulfillment', 'Pickup, delivery, curbside and drive-through, each with your own rules. Catering too.'],
  ['gauge', 'Demand and capacity', 'Lead times and limits that follow the rush, so no kitchen gets buried.'],
  ['menu', 'Custom menus', 'Unlimited nested modifiers, sizes and layouts for your most complex items.'],
  ['map', 'Menus and locations', 'Update prices and menus for many locations at once. Schedule LTOs by time and day.'],
]

const PEOPLE = [
  'We work as part of your team, inside the systems you already use.',
  'Our leaders and developers have built for brands with 10 to 1,500 locations.',
  'A dedicated client success team with years in restaurant technology.',
  'A modern platform, made to grow with your brand.',
]

const REVIEWS = [
  { brand: 'Pizza Ranch', logo: 'review-pizza-ranch', height: 69, text: 'A record share of out-the-door orders came through online ordering on the first weekend.' },
  { brand: 'Chop Stop', logo: 'review-chop-stop', height: 46, text: 'Marketplace setup was trouble free. Menu and price changes are quick, and orders reach the POS at every location.' },
  { brand: 'Winking Lizard Tavern', logo: 'review-winking-lizard', height: 87.4, text: 'More guests order online instead of calling, and the restaurants get fewer calls about orders.' },
  { brand: 'Beggars Pizza', logo: 'review-beggars', height: 59.8, text: 'Moving from the old platform went smoothly, thanks to clear communication and personal attention.' },
]

const NEWS = [
  { tag: 'Product', date: 'Sep 16, 2026', iso: '2026-09-16', title: 'Onosys expands its integration ecosystem', text: 'More POS, payment, loyalty, delivery, catering and gift card choices for brands with many locations.' },
  { tag: 'Company', date: 'Apr 20, 2026', iso: '2026-04-20', title: 'Chris Anderle promoted to CEO and President', text: 'Onosys enters its next stage of growth.' },
  { tag: 'Company', date: 'Feb 17, 2026', iso: '2026-02-17', title: 'New board members and a Strategic Advisory Council', text: 'Part of a wider relaunch of the business.' },
]

/* ---------- product cards (same classes as Home A) ---------- */

function MarketCard() {
  const rows: [string, number, string, boolean?][] = [
    ['DoorDash', 18, 'Menu in sync'],
    ['Uber Eats', 12, 'Menu in sync'],
    ['Grubhub', 7, '2 items paused', true],
    ['Skip the Dishes', 3, 'Menu in sync'],
  ]
  return (
    <div className="market-card">
      <div className="card-head">
        <div className="card-title">Marketplaces</div>
        <div className="card-note">Today, 40 orders</div>
      </div>
      <div className="market-rows">
        {rows.map(([name, orders, status, paused]) => (
          <div className="market-row" key={name}>
            <b>{name}</b>
            <span className={paused ? 'status is-honey' : 'status'}>{status}</span>
            <b>{orders}</b>
          </div>
        ))}
      </div>
    </div>
  )
}

function CallCard() {
  return (
    <div className="call-card">
      <div className="caller">
        <div className="caller-icon">
          <Icon name="phone" color="var(--bottle)" size={22} />
        </div>
        <div>
          <div className="caller-name">Returning guest</div>
          <div className="card-note">(555) 010-0142 · Harbor Road</div>
        </div>
      </div>
      <div className="last-order">
        <div className="card-note">Last order, May 25, 2026</div>
        <div className="strong-15">2 Pepperoni, 14 in · 1 Garlic knots</div>
      </div>
      <div className="call-actions">
        <span className="is-fill">Order again</span>
        <span className="is-line">New order</span>
      </div>
    </div>
  )
}

/* ---------- sections ---------- */

function Top() {
  return (
    <section className="band hb-top" id="top">
      <div className="wrap">
        <Header ground="var(--paper)" light />
        <div className="hb-hero">
          <h1 className="hb-hero-title" data-reveal>
            Your brand’s ordering.
            <br />
            On every channel.
          </h1>
          <p className="hb-hero-lead" data-reveal style={step(1)}>
            One platform for your website, your app, the marketplaces and the phone.
          </p>
          <div className="hb-hero-actions" data-reveal style={step(2)}>
            <Link className="btn btn--moss" to="/#demo">
              Schedule a demo
            </Link>
            <Link className="btn hb-btn-line" to="/#solutions">
              See the solutions
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/* "34 of 40 orders": the butter arc covers 34/40 of the ring, from 12 o'clock clockwise. */
const ARC_END = (-90 + 360 * (34 / 40)) * (Math.PI / 180)
const ARC_PATH = `M120 28A92 92 0 1 1 ${(120 + 92 * Math.cos(ARC_END)).toFixed(2)} ${(120 + 92 * Math.sin(ARC_END)).toFixed(2)}`

function Bento() {
  return (
    <section className="band hb-bento" aria-label="Onosys at a glance">
      <div className="wrap">
        <div className="hb-tile hb-tile--photo" role="img" aria-label="A restaurant team member carrying takeout orders" data-reveal="pop" />
        <div className="hb-tile hb-tile--count" data-reveal="pop" style={step(1)}>
          <div className="hb-ring">
            <svg width="240" height="240" viewBox="0 0 240 240" aria-hidden="true">
              <circle cx="120" cy="120" r="92" fill="none" stroke="var(--moss)" strokeWidth="30" />
              <path className="hb-arc" d={ARC_PATH} pathLength={1} fill="none" stroke="var(--butter)" strokeWidth="30" strokeLinecap="round" />
            </svg>
            <div className="hb-ring-copy">
              <div className="hb-ring-count">34</div>
              <div className="hb-ring-note">of 40 orders</div>
            </div>
          </div>
          <div className="hb-busy">
            <span className="hb-dot-honey" aria-hidden="true" />
            Elm Street is busy
          </div>
        </div>
        <div className="hb-tile hb-tile--ticket" data-reveal="pop" style={step(2)} aria-hidden="true">
          <div className="hb-ticket">
            <Ticket width={220} />
          </div>
        </div>
        <div className="hb-tile hb-tile--pins" data-reveal="pop" style={step(3)}>
          <div className="hb-pins" aria-hidden="true">
            <span style={{ left: 60, top: 40 }}>
              <Pin size={120} color="var(--butter)" ground="var(--moss)" dot="var(--butter)" />
            </span>
            <span style={{ left: 10, top: 20 }}>
              <Pin size={52} color="var(--paper)" ground="var(--moss)" />
            </span>
            <span style={{ left: 186, top: 30 }}>
              <Pin size={44} color="var(--mint)" ground="var(--moss)" />
            </span>
            <span style={{ left: 176, top: 140 }}>
              <Pin size={58} color="var(--paper)" ground="var(--moss)" />
            </span>
            <span style={{ left: 24, top: 150 }}>
              <Pin size={40} color="var(--mint)" ground="var(--moss)" />
            </span>
          </div>
          <p className="hb-pins-label">86 locations, one menu</p>
        </div>
      </div>
    </section>
  )
}

function Trusted() {
  return (
    <section className="band hb-trusted">
      <div className="wrap">
        <div className="hb-trusted-card" data-reveal>
          <div className="trusted-label">Trusted by</div>
          <div className="hb-trusted-row">
            {TRUSTED.map((brand, i) => (
              <div className="trusted-tile" key={brand} data-reveal="pop" style={step(i + 1)}>
                <img src={`/home/trusted-${TRUSTED_FILES[i]}.png`} alt={brand} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Heading({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <section className="band hb-head" id={id}>
      <div className="wrap">
        <h2 className="hb-h2" data-reveal>
          {children}
        </h2>
      </div>
    </section>
  )
}

function Solutions() {
  return (
    <section className="band hb-solutions">
      <div className="wrap">
        <article className="hb-sol hb-sol--online" data-reveal>
          <div className="hb-sol-copy">
            <h3>Online ordering</h3>
            <p>Your own branded ordering on web and mobile. Not a generic template with your logo on top.</p>
            <Link className="hb-link hb-link--bottle" to="/#demo">
              See online ordering
            </Link>
          </div>
          <div className="hb-sol-stage" aria-hidden="true">
            <MenuCard width={400} />
          </div>
        </article>
        <article className="hb-sol hb-sol--market" data-reveal style={step(1)}>
          <div className="hb-sol-copy">
            <h3>Marketplace management</h3>
            <p>Menus, orders and reports for DoorDash, Uber Eats, Grubhub and Skip the Dishes, in one place.</p>
          </div>
          <div className="hb-sol-stage" aria-hidden="true">
            <MarketCard />
          </div>
        </article>
        <article className="hb-sol hb-sol--call" data-reveal style={step(2)}>
          <div className="hb-sol-copy">
            <h3>Call center</h3>
            <p>A web app for agents. Order history, favorites and saved cards, so a phone order takes a minute.</p>
          </div>
          <div className="hb-sol-stage" aria-hidden="true">
            <CallCard />
          </div>
        </article>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section className="band hb-features">
      <div className="wrap">
        <div className="hb-features-card">
          {FEATURES.map(([icon, title, text], i) => (
            <article className="hb-feature" key={title} data-reveal style={step(i)}>
              <div className="icon-badge">
                <Icon name={icon} color="var(--bottle)" />
              </div>
              <h3>{title}</h3>
              <p className="body">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Pizza() {
  return (
    <section className="band hb-pizza">
      <div className="wrap">
        <div className="hb-pizza-copy" data-reveal>
          <h2>Onosys slices better.</h2>
          <p>Onosys is built for pizza and offers a comprehensive platform for managing pizza orders, delivery and menus, with a focus on customization, efficiency and flexibility.</p>
          <Link className="btn btn--butter" to="/#demo">
            See pizza ordering
          </Link>
        </div>
        <div className="hb-pizza-photo" data-reveal="pop" style={step(1)}>
          <div className="hb-pizza-picture" role="img" aria-label="A pepperoni pizza with a slice being lifted" />
          <ReadyCard className="hb-ready" time="6:35 PM" place="Pickup, Downtown" reveal="pop" style={step(5)} />
          <OrderCard className="hb-order" reveal="pop" style={step(3)} />
        </div>
      </div>
    </section>
  )
}

function People() {
  return (
    <section className="band hb-people">
      <div className="wrap">
        <div className="hb-people-card" data-reveal>
          <div className="hb-people-photo" role="img" aria-label="A team member carrying takeout orders" data-reveal="pop" style={step(1)} />
          <div className="hb-people-copy">
            <h2 data-reveal style={step(2)}>
              Great product.
              <br />
              Better people.
            </h2>
            <ul>
              {PEOPLE.map((line, i) => (
                <li key={line} data-reveal style={step(i + 3)}>
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

const VISIBLE = 3 // cards in view at 1440
const STEP = 455 // card 435 + gap 20

function Reviews() {
  const last = REVIEWS.length - VISIBLE
  const [at, setAt] = useState(0)
  const previous = useRef<HTMLButtonElement>(null)
  const next = useRef<HTMLButtonElement>(null)

  // An arrow that becomes disabled loses focus: hand it to the other arrow once the new state is drawn.
  const handOff = useRef<HTMLButtonElement | null>(null)
  useEffect(() => {
    handOff.current?.focus()
    handOff.current = null
  }, [at])

  const go = (to: number) => {
    const target = Math.max(0, Math.min(last, to))
    if (target === 0 && document.activeElement === previous.current) handOff.current = next.current
    if (target === last && document.activeElement === next.current) handOff.current = previous.current
    setAt(target)
  }

  return (
    <section className="band hb-reviews" aria-roledescription="carousel" aria-label="What brands say">
      <div className="wrap">
        <div className="hb-head-row" data-reveal>
          <h2 className="hb-h2">What brands say.</h2>
          <div className="arrows">
            <button className="arrow" type="button" ref={previous} aria-label="Previous review" disabled={at === 0} onClick={() => go(at - 1)}>
              <Icon name="previous" />
            </button>
            <button className="arrow arrow--fill" type="button" ref={next} aria-label="Next review" disabled={at === last} onClick={() => go(at + 1)}>
              <Icon name="next" />
            </button>
          </div>
        </div>
        <div className="hb-slider" data-reveal style={step(1)}>
          <div className="hb-track" style={{ transform: `translateX(${-at * STEP}px)` }}>
            {REVIEWS.map((review, i) => (
              <figure className="hb-review" key={review.brand} aria-hidden={i < at || i >= at + VISIBLE ? true : undefined}>
                <div className="hb-review-logo">
                  <img src={`/home/${review.logo}.png`} alt="" style={{ height: review.height }} />
                </div>
                <blockquote>{review.text}</blockquote>
                <figcaption>{review.brand}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="hb-dots">
          {Array.from({ length: last + 1 }, (_, position) => (
            <button
              className="hb-dot"
              type="button"
              key={position}
              aria-label={`Show reviews ${position + 1} to ${position + VISIBLE}`}
              aria-current={position === at ? 'true' : undefined}
              onClick={() => go(position)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function News() {
  return (
    <section className="band hb-news" id="news">
      <div className="wrap">
        <div className="hb-head-row" data-reveal>
          <h2 className="hb-h2">Latest articles.</h2>
          <Link className="hb-link" to="/#news">
            All articles
          </Link>
        </div>
        <div className="hb-news-row">
          {NEWS.map((item, i) => (
            <article className="hb-article" key={item.title} data-reveal style={step(i)}>
              <div className={`hb-article-media hb-article-media--${i}`} aria-hidden="true">
                {i === 1 && (
                  <>
                    <span className="hb-circle" style={{ left: -60, top: 60, width: 300, height: 300, background: 'var(--bottle)' }} />
                    <span className="hb-circle" style={{ left: 264, top: 120, width: 240, height: 240, background: 'var(--butter)' }} />
                  </>
                )}
                {i === 2 && (
                  <>
                    <span className="hb-circle" style={{ left: 60, top: 110, width: 110, height: 110, background: 'var(--moss)' }} />
                    <span className="hb-circle" style={{ left: 188, top: 70, width: 150, height: 150, background: 'var(--bottle)' }} />
                    <span className="hb-circle" style={{ left: 356, top: 110, width: 110, height: 110, background: 'var(--moss)' }} />
                  </>
                )}
              </div>
              <div className="hb-article-body">
                <div className="hb-article-meta">
                  <span className="hb-tag">{item.tag}</span>
                  <time dateTime={item.iso}>{item.date}</time>
                </div>
                <h3>{item.title}</h3>
                <p className="body">{item.text}</p>
                <Link className="hb-link" to="/#news">
                  Read article
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Demo() {
  return (
    <section className="band hb-demo" id="demo">
      <div className="wrap">
        <div className="hb-demo-card" data-reveal>
          <div className="hb-demo-copy">
            <h2>See it with your own menu.</h2>
            <div className="contact">
              <a href="tel:8886667976">
                <Icon name="phone" color="var(--butter)" />
                888.ONOSYS.NOW
              </a>
              <a href="mailto:support@onosys.com">
                <Icon name="mail" color="var(--butter)" />
                support@onosys.com
              </a>
            </div>
          </div>
          <DemoForm className="hb-form" reveal={false} />
        </div>
      </div>
    </section>
  )
}

/* ---------- page ---------- */

export function HomeB() {
  return (
    <Page title="Onosys. Every order, at every location.">
      <Top />
      <main>
        <Bento />
        <Trusted />
        <Heading id="solutions">
          Three ways to order.
          <br />
          One place to run them.
        </Heading>
        <Solutions />
        <Heading>What every location gets.</Heading>
        <Features />
        <Pizza />
        <People />
        <Reviews />
        <News />
        <Demo />
      </main>
      <Footer />
    </Page>
  )
}
